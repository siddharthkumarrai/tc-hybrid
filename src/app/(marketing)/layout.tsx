import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-[70vh] px-6 pt-32 pb-24">
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
      <Footer />
    </>
  );
}
