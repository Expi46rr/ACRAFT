# ACRAFT — Development Roadmap v1.0

## Принцип
Один этап за раз. Сначала foundation, затем вертикальный сценарий от каталога до заявки, потом polish, товарные данные и запуск. Каждый этап завершается проверкой и коротким отчётом владельцу. Не считать выполненным то, что лишь запланировано.

### Phase 0 — Project foundation
- [x] Создать новый Next.js App Router проект с TypeScript strict, Tailwind, ESLint, src/, import alias.
- [x] Согласованные зависимости по необходимости; lockfile, .gitignore, .env.example (без секретов), README, scripts lint/typecheck/build/test.
- [ ] next-intl, корневой redirect на /uk/, /uk и /en/, переключение с сохранением текущего маршрута.
- [x] Глобальные токены, Manrope, базовый контейнер; простой layout без полной главной.
- [ ] Локализованный not-found и smoke страниц.
- [x] Проверить lint, typecheck, production build, запуск локально.

Проверено: lint, typecheck, тест словарей, production build (Webpack), локальный запуск и HTTP smoke для `/`, `/uk`, `/en` и локализованных 404. Переключатель реализован, но проверка взаимодействия в браузере и responsive QA остаются открытыми; установленный в окружении Node 26 отличается от зафиксированного Node 24 LTS.
Acceptance: обе локали работают,нет ошибок, документация сохранена. Остановиться и представить результат; не подключать Telegram/аналитику и не деплоить публично на этом этапе.

### Phase 1 — Brand shell & Design System
- [ ] Подготовить вектор выбранного Cat Space (сверка с референсом 04, не новый знак), wordmark, горизонтальную/вертикальную/инверсную версии, favicon.
- [ ] Header desktop/tablet/mobile, Footer, buttons, typography, containers, links, focus.
- [ ] Paw Progress loader только на реальных loading states; эксперимент Unrolling Yarn с fallback active underline.
- [ ] UI primitives: accordion, form fields, swatches, price formatting.
Acceptance: 360/390/768/820/1024/1440 px без overflow, keyboard/mobile menu, reduced motion, единый стиль. Визуальное согласование с владельцем.

### Phase 2 — Homepage
- [ ] Cinematic hero (3 изображения, controls, pause, fallback, static H1 и CTA).
- [ ] Collections, featured models, краткая philosophy в Materials.
- [ ] Repairability, custom projects, How to Order, FAQ, Footer.
- [ ] Заготовки реальных страниц; не оставлять мёртвые CTA.
- [ ] Использовать локальные демонстрационные assets с ясным статусом; только реальные фото производства на публичном сайте.
Acceptance: соответствие макетам и DESIGN-SYSTEM.md, структуры каталогов, mobile crops, активная навигация; no blocking animations. Демо не становится публичным продающим сайтом.

### Phase 3 — Data & Catalog
- [ ] Domain types, data fixtures, validate all data, repository contract и local implementation.
- [ ] Category/subcategory routes, фильтр цены, сортировка (рекомендованные и цена), empty/reset, URL params, breadcrumbs.
- [ ] ProductCard image hover + touch alternative; featured берёт те же данные, не дублировать.
- [ ] Tests: visibility/drafts, references, localization, stable identifiers.
Acceptance: новая модель добавляется только через TS данные, без правки React UI; нет неподтверждённой популярности; пустые категории скрыты.

### Phase 4 — Product Page & Pricing
- [ ] Gallery, dimensions, weight, specifications, assemblies, related parts, option groups, defaults.
- [ ] Pure pricing engine и серверная проверка выбора.
- [ ] Состояния unavailable/unknown, допустимость опций, цена и summary.
- [ ] CTA и открытие формы заявки; цены фиктивных fixtures не выдавать за реальные.
Acceptance: изменение параметров корректно пересчитывает цену; невалидные конфигурации нельзя отправить. Unit tests, 2 локали, адаптив.

### Phase 5 — Order Form & Telegram
- [ ] Zod schema + Formik, минимальные contact fields, validation, consent/notice.
- [ ] API route, bot server-only, защитные ограничения, обработка ошибок; on success structured lead.
- [ ] Тестовый чат/мок, проверить server recompute и no false success.
- [ ] Поддержка custom inquiry / B2B при готовности страницы; отдельный тип заявки.
Acceptance: тестовая заявка содержит полную выжимку, пользователь видит состояние, секретов и ПД нет в логах/analytics. Без онлайн-оплаты, аккаунтов, корзины.

### Phase 6 — Supporting pages, SEO & Analytics
- [ ] About, custom, partners, support, delivery, contacts, юридические страницы с подтверждёнными текстами.
- [ ] SEO metadata, OG, sitemap, robots, hreflang, canonical, schema; 404.
- [ ] GA4 events и Search Console при наличии домена и настроек; privacy gating при необходимости; debug/test отдельно.
- [ ] 100% UI labels UA/EN, длинные строки, language switching.
Acceptance: crawl/readability, consent, no placeholder legal promises, кликабельные ссылки, отсутствие моковых отзывов.

### Phase 7 — Product Collection & Production assets
Владелец параллельно исследует возможности производства и утверждает только воспроизводимые модели. Для каждого SKU: оригинальная конструкция, BOM, трудочасы, фото/визуализация, размеры в собранном виде, вес, упаковка, опции, контроль устойчивости и сборки, чертежи, сроки, цена, совместимые запчасти, инструкция + QR. Планировать реалистичную мощность с учётом рабочего графика. Не принимать визуальную генерацию за техническое подтверждение.
- [ ] Утвердить ассортимент/названия (Mono, Terra и т.п. ранее лишь примеры).
- [ ] Сделать фото в едином стиле, фактические материалы, реальные процессы; маркировать визуализации.
- [ ] Уточнить себестоимость, экономику, предоплату и условия отмены, доставку/возврат, статус продавца, реквизиты, контакты.
- [ ] Проверить название/домен/товарный знак, финальный векторный логотип.
Acceptance: ни одного неподтверждённого товара, цены, характеристики или обещания в продающем каталоге.

### Phase 8 — QA & Launch
- [ ] Lint, TypeScript, tests, production build; проверить env.
- [ ] Responsive, keyboard, contrast, reduced motion, forms, fake/spam/invalid submissions, error handling, cross-browser.
- [ ] Проверить реальные товарные данные, инструкции, юридические условия, оплату, логистику и действия при отказе.
- [ ] Preview/staging на Vercel, noindex/ограничение доступа; владелец проверяет до публичного запуска.
- [ ] Только по отдельному согласованию — домен, production deployment, индексация, реальные заявки.
- [ ] После запуска: проверить события и реальный учёт заявок, конверсий, заказов, себестоимости, отказов. Никогда не фабриковать search volume / продажи.
Acceptance: все критические проверки пройдены, владельцем согласован публичный запуск.

## Позже
V2: MongoDB для заказов и/или каталога независимо, админка, корзина, оплата, CRM и доставка по фактической необходимости.
V3: стандартизация модулей и испытания → 2D builder → при необходимости 3D. Ограниченные совместимые соединения, расчёт BOM и цены; не свободное моделирование. Партнёрский кабинет только при проверенном B2B спросе.

## Первый промпт для Codex
«Проект ACRAFT. Прочитай AGENTS.md и все docs/*.md. Реализуй только Phase 0 из DEVELOPMENT-ROADMAP.md в текущем новом репозитории. Сначала проверь его состояние и доступный Node/package manager. Не заменяй существующие файлы без необходимости, не добавляй каталог, моковые товары, Telegram, MongoDB, GA4 и не публикуй сайт. Используй согласованный стек, создай основу i18n, Manrope и дизайн-токены. Проверь lint, typecheck, build, локальные маршруты /uk и /en. В конце перечисли изменённые файлы, выполненные проверки, ограничения и следующий этап. Остановись после Phase 0».
