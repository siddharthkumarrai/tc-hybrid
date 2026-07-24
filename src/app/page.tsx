import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/sections/hero";
import { Problem } from "@/components/sections/problem";
import { Solution } from "@/components/sections/solution";
import { Services } from "@/components/sections/services";
import { TrustLine } from "@/components/sections/trust-line";
import { Proof } from "@/components/sections/proof";
import { FinalCta } from "@/components/sections/final-cta";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <TrustLine />
        <Proof />
        <FinalCta />
        {/* <Problem />
        <Solution /> */}
      </main>
      <Footer />
    </>
  );
}
