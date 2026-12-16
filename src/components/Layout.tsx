import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router-dom";
import Header from "./kosnica/Header";
import Footer from "./kosnica/Footer";

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const { key } = useLocation();
  const tip = useNavigationType();

  // Klik na link vodi na vrh stranice, i kad je ta stranica već otvorena. Nazad i naprijed (POP) zadržavaju skrol.
  useLayoutEffect(() => {
    if (tip !== "POP") window.scrollTo(0, 0);
  }, [key, tip]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
};

export default Layout;
