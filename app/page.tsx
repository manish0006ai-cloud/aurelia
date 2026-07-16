import Scene01Hero from "@/components/scenes/Scene01Hero";
import Scene04Services from "@/components/scenes/Scene04Services";
import Scene06Artists from "@/components/scenes/Scene06Artists";

export default function Home() {
  return (
    <div className="flex flex-col bg-[#050505]">
      <Scene01Hero />
      <Scene04Services />
      <Scene06Artists />
    </div>
  );
}
