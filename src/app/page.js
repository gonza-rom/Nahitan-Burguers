import Header from '@/components/Header';
import Hero from '@/components/Hero';
import MenuSection from '@/components/MenuSection';
import PromoBanner from '@/components/PromoBanner';
import CartDrawer from '@/components/CartDrawer';
import CartToast from '@/components/CartToast';
import WhatsappFloat from '@/components/WhatsappFloat';
import Footer from '@/components/Footer';
import { getMenu } from '@/lib/menu';

export const dynamic = 'force-dynamic';

export default async function Home() {
  const { categorias, menu } = await getMenu();

  return (
    <main>
      <Header />
      <Hero />
      <MenuSection categorias={categorias} menu={menu} />
      <PromoBanner />
      <Footer />
      <CartDrawer />
      <CartToast />
      <WhatsappFloat />
    </main>
  );
}
