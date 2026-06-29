import { BrandStory } from "@/components/home/brand-story";
import { CategoryGrid } from "@/components/home/category-grid";
import { CollectionBanners } from "@/components/home/collection-banners";
import { EditorialSection } from "@/components/home/editorial-section";
import { HeroSlider } from "@/components/home/hero-slider";
import { InstagramGallery } from "@/components/home/instagram-gallery";
import { Newsletter } from "@/components/home/newsletter";
import { ProductShowcase } from "@/components/home/product-showcase";
import { SocialProof } from "@/components/home/social-proof";
import { siteConfig } from "@/config/site";

export default function HomePage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    slogan: siteConfig.tagline,
    sameAs: Object.values(siteConfig.socials)
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      <HeroSlider />
      <CollectionBanners />
      <CategoryGrid />
      <ProductShowcase />
      <EditorialSection />
      <BrandStory />
      <SocialProof />
      <InstagramGallery />
      <Newsletter />
    </>
  );
}
