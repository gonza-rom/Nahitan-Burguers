import Header from '@/components/Header';
import Hero from '@/components/Hero';
import MenuSection from '@/components/MenuSection';
import PromoBanner from '@/components/PromoBanner';
import CartDrawer from '@/components/CartDrawer';
import CartToast from '@/components/CartToast';
import WhatsappFloat from '@/components/WhatsappFloat';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main>
      <Header />
      <Hero />
      <MenuSection />
      <PromoBanner />
      <Footer />
      <CartDrawer />
      <CartToast />
      <WhatsappFloat />
    </main>
  );
}