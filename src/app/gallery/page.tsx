import { Navbar } from "@/components/Navbar";
import { Gallery } from "@/components/Gallery";
import { ImageMarquee } from "@/components/ImageMarquee";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";

export default function GalleryPage() {
  return (
    <>
      <Navbar />
      <main className="pt-16">
        <Gallery />
        <ImageMarquee />
      </main>
      <Footer />
      <FloatingActions />
    </>
  );
}
