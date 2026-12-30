import {getTranslations} from 'next-intl/server';
import {Link} from '@/i18n/navigation';

export default async function NotFound() {
  const t = await getTranslations('NotFound');
  return <main className="container-base py-16"><h1 className="text-3xl font-semibold">{t('title')}</h1><Link className="mt-6 inline-block underline underline-offset-4" href="/">{t('home')}</Link></main>;
}
