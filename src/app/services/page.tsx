import { Navbar } from "@/components/Navbar";
import { Services } from "@/components/Services";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function ServicesPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Services />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
