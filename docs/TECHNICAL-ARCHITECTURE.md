# ACRAFT — Technical Architecture v1.0

## Stack
Утверждено: Next.js App Router, TypeScript strict, Tailwind, Motion (обычные UI transitions), GSAP (только оправданные сложные эффекты), next-intl, Formik + Zod (общий adapter ошибок Zod → Formik; Zod также на сервере), Telegram Bot API, GitHub, Vercel, GA4 и Search Console. Не добавлять пакет без необходимости. Версии выбрать совместимые на момент инициализации и зафиксировать lockfile; текущие документы библиотек сверять при реализации. Использовать поддерживаемую версию Node, записать в engines/.nvmrc.

## Project layout (предложение для реализации)
```text
acraft/
  AGENTS.md
  docs/
  public/images/{hero,categories,products,workshop}/
  public/logo/
  messages/{uk,en}.json
  src/
    app/[locale]/{layout,page,not-found}.tsx
    app/[locale]/catalog/
    app/[locale]/product/[slug]/
    app/[locale]/{about,custom,partners,support,delivery,contacts,privacy,terms,returns}/
    app/api/orders/route.ts
    app/sitemap.ts
    app/robots.ts
    components/{layout,home,catalog,product,configurator,forms,ui}/
    domain/{catalog,pricing,orders}/
    data/{products,categories,options}/
    repositories/
    schemas/
    lib/{telegram,analytics,security}/
    i18n/
  tests/
  .env.example
```
Server Components для данных каталога/SEO; Client Components только для interactive islands: slider, menu, selectors, forms. Не импортировать серверные секреты в client bundle.

## Repository Pattern
Хранение каталога V1 в строго типизированных TS-файлах. UI получает данные только через публичный слой репозитория; асинхронный контракт, не импортировать fixtures напрямую из React-компонентов. Заказы на старте не сохраняются в БД, Telegram — инструмент обработки заявок. Вести отдельный ручной учёт подтверждений.
```ts
interface ProductRepository {
  getAll(): Promise<Product[]>;
  getById(id: string): Promise<Product | null>;
  getBySlug(slug: string): Promise<Product | null>;
  getByCategory(categoryId: string): Promise<Product[]>;
  getFeatured(): Promise<Product[]>;
}
```
LocalProductRepository — V1. MongoProductRepository — позже (MongoDB утверждена владельцем). При миграции: схема и индексы MongoDB, validation, стабильные IDs/slug/SKU, перенос TS данных, сверка, тесты контракта, серверные запросы и cache/revalidation, переключение конфигурации с rollback. Админ-панель отдельный этап с auth/authorization. Переход не автоматический, но UI переиспользуется.

## Domain models (рабочее предложение)
```ts
type Locale = "uk" | "en";
type LocalizedText = Record<Locale, string>;
type ProductStatus = "draft" | "made-to-order" | "available" | "unavailable";
type DimensionsMm = { width: number; depth: number; height: number };
type ProductImage = {
  src: string; alt: LocalizedText;
  kind: "studio" | "lifestyle" | "detail" | "assembly" | "diagram";
  isVisualization: boolean; width: number; height: number;
};
type OptionChoice = {
  id: string; label: LocalizedText; priceDeltaMinor: number;
  active: boolean; swatch?: string;
};
type OptionGroup = {
  id: string; label: LocalizedText; required: boolean;
  choices: OptionChoice[]; defaultChoiceId?: string;
};
type Product = {
  id: string; sku: string; slug: string; categoryId: string;
  subcategoryId?: string; name: LocalizedText; description: LocalizedText;
  basePriceMinor: number; currency: "UAH";
  status: ProductStatus; featured: boolean;
  images: ProductImage[]; dimensionsMm?: DimensionsMm;
  weightGrams?: number; packageDimensionsMm?: DimensionsMm;
  packageWeightGrams?: number;
  materials: LocalizedText; specifications: Record<string, LocalizedText>;
  optionGroups: OptionGroup[]; compatiblePartIds: string[];
  incompatibleChoices?: string[][];
  leadTime?: LocalizedText; assemblyGuideUrl?: string;
  verifiedLoadKg?: number;
};
```
Money integer копейки, размер mm и вес grams, локализованное форматирование. Stable IDs не менять при переводе/rename. Категории, подкатегории, option choices имеют IDs; валидировать уникальность, обязательные переводы, существование связей, цену >=0, корректные defaults, конфликты. Draft не выдавать в публичном каталоге; unavailable отображать только если есть полезная причина.

## Pricing Engine
Domain pure function shared client/server: resolve defaultConfiguration, normalize selection, проверить option-group membership, доступность, обязательные choices, несовместимости, количество (ограничение по политике), суммировать base + deltas. Не доверять переданной цене. Сервер — истина, клиент — предварительный расчёт; перед отправкой показывать итог и уведомлять об изменении цены. Отсутствие обязательных параметров → понятная ошибка. Тесты суммы, неверных IDs, отрицательной цены, дублей, недоступного сочетания и клиента с устаревшими данными. Только валидные технически проверенные комбинации публикуются.

## Telegram orders
POST /api/orders — ограничить размер body, Zod schema, проверка product visibility, option IDs, нормализация контакта, серверный расчёт цены, escaping plain text (не HTML/Markdown от пользователя), ограничение длины сообщения. Передавать Bot API только сервером, timeout, обрабатывать HTTP и Telegram ok:false. Успешный ответ клиенту только после принятия Bot API; при неопределённом результате не гарантировать exactly-once и не повторять бесконтрольно. Reference ID в сообщении и ответе, disable submit while pending. Rate limit устойчивый к serverless (внешний shared rate limiter или platform protection); honeypot, проверка origin, тесты spam/invalid. Не утверждать надёжную дедупликацию без общего хранилища; при необходимости подключить его отдельно.
Env: TELEGRAM_BOT_TOKEN, TELEGRAM_CHAT_ID, NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_GA_ID (optional), secrets rate limiter при выборе. .env.example только placeholders; .env.local в gitignore; никакого токена в коде/логах. Для QA — mock/отдельный тестовый чат, никакой отправки клиентских данных без согласованного рабочего контура.
Собирать минимум ПД; не включать имя/телефон/Telegram/комментарий/адрес в GA4, URL или логи. Политика хранения/доступа и удаления заявок до запуска.

## SEO / locale
UA default, EN alternate; localised metadata, canonical на текущий язык, hreflang uk/en/x-default при согласованном URL, sitemap только public/indexable, robots без утечек секретов, staging noindex/access control; Product structured data только подтвержденные цена/наличие, не добавлять вымышленные рейтинг/отзывы. OG, изображения next/image, стабильные URL; notFound для unknown/draft. Не индексировать бесконечные комбинации query filters.
GA4: view_item_list, select_item, view_item, configure_product, begin_order, generate_lead (только успешная заявка), contact_click. Без ПД, дублирования, тестовой статистики в production. Не считать заявки продажами. Реальные продажи, предоплаты, отказы, маржа — отдельный учёт. Согласие/применимость аналитики проверить до запуска.

## Производительность и QA
SSR/SSG где подходит, responsive images, первый hero priority, остальные lazy/предзагрузка дозированно; не загружать тяжёлые анимации на всех страницах. Responsive/adaptive tests, клавиатура, контраст WCAG AA, reduced motion, стабильная верстка без CLS. Lint/typecheck/build + unit tests pricing/validation/repo, integration mocked Telegram, browser smoke tests маршрутов/форм/языков. QA проверяет отсутствие ошибок console, битых ссылок, горизонтального скролла, missing translations. Рабочие цели Lighthouse на репрезентативной mobile сборке: performance >=85 и accessibility >=90, не обещание фактически достигнутых значений. Перед launch измерить и зафиксировать.
