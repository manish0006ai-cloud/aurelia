import Scene01Hero from "@/components/scenes/Scene01Hero";
import Scene02Luxury from "@/components/scenes/Scene02Luxury";
import Scene03Transformation from "@/components/scenes/Scene03Transformation";
import Scene04Services from "@/components/scenes/Scene04Services";
import Scene05Gallery from "@/components/scenes/Scene05Gallery";
import Scene06Artists from "@/components/scenes/Scene06Artists";
import Scene07Testimonials from "@/components/scenes/Scene07Testimonials";
import Scene08Booking from "@/components/scenes/Scene08Booking";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Scene01Hero />
      <Scene02Luxury />
      <Scene03Transformation />
      <Scene04Services />
      <Scene05Gallery />
      <Scene06Artists />
      <Scene07Testimonials />
      <Scene08Booking />
    </div>
  );
}
