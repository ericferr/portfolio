import Recorrido from '@/components/Recorrido';
import { textos } from '@/lib/sistemas';

export function generateStaticParams() {
  return [{ lang: 'es' }, { lang: 'en' }];
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  return { title: `${textos[lang].titulo} · Eric Ferreira` };
}

export default async function Pagina({ params }) {
  const { lang } = await params;
  return <Recorrido lang={lang} />;
}
