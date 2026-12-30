import type {Metadata} from 'next';
import {hasLocale, NextIntlClientProvider} from 'next-intl';
import {setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import {LanguageSwitcher} from '@/components/language-switcher';
import '../globals.css';

export const metadata: Metadata = {title: 'ACRAFT', robots: {index: false, follow: false}};
export function generateStaticParams() { return routing.locales.map((locale) => ({locale})); }
export default async function LocaleLayout({children, params}: {children: React.ReactNode; params: Promise<{locale: string}>}) {
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) notFound();
  setRequestLocale(locale);
  return <html lang={locale}><body><NextIntlClientProvider><header className="container-base flex justify-end py-4"><LanguageSwitcher /></header>{children}</NextIntlClientProvider></body></html>;
}
