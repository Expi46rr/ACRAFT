import {getTranslations} from 'next-intl/server';

export default async function Home() {
  const t = await getTranslations('Home');
  return <main className="container-base py-16"><h1 className="text-4xl font-semibold tracking-tight">{t('title')}</h1><p className="mt-4">{t('description')}</p></main>;
}
