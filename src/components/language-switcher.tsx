'use client';

import {useLocale, useTranslations} from 'next-intl';
import {usePathname} from '@/i18n/navigation';
import {Link} from '@/i18n/navigation';
import {routing} from '@/i18n/routing';

export function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();
  const t = useTranslations('Language');
  return <nav aria-label={t('label')} className="flex gap-4">{routing.locales.map((language) =>
    <Link key={language} href={pathname} locale={language} aria-current={locale === language ? 'page' : undefined} className="inline-flex min-h-11 items-center underline-offset-4 aria-[current=page]:underline">{language.toUpperCase()}</Link>
  )}</nav>;
}
