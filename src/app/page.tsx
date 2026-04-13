import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProducts } from "@/components/home/FeaturedProducts";
import { BrandStory, TrustBadges } from "@/components/home/BrandStory";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      <HeroSection />
      <TrustBadges />
      <FeaturedProducts />
      <BrandStory />
    </div>
  );
}
