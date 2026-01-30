import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { ReactNode } from "react";

type LayoutProps = {
  children: ReactNode;
};

export default function Layout({ children }: LayoutProps) {
  return (
    <>
      <Header />
      <main className="container mx-auto px-4 py-8 min-h-screen">{children}</main>
      <Footer />
    </>
  );
}
