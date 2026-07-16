import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Scene05Gallery from "@/components/scenes/Scene05Gallery";

export default function GalleryPage() {
  return (
    <div className="flex flex-col bg-[#050505] min-h-screen">
      <Header />
      
      <main className="flex-grow pt-24">
        <Scene05Gallery />
      </main>

      <Footer />
    </div>
  );
}
