import Header from "./layout/Header";
import Footer from "./layout/Footer";
import WhatsAppButton from "./WhatsAppButton";
import CookieBanner from "./CookieBanner";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <WhatsAppButton />
      <CookieBanner />
    </div>
  );
};

export default Layout;
