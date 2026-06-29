import { SectionHeading } from "@/components/common/section-heading";

export function BrandStory() {
  return (
    <section className="bg-white py-20">
      <div className="container grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
        <SectionHeading
          align="left"
          eyebrow="Brand Story"
          title="Tradition reimagined through cut, craft, and confidence"
        />
        <div className="grid gap-6 text-base leading-8 text-muted-foreground md:grid-cols-2">
          <p>
            NI2 Fashion creates luxury ethnic womenswear for women who want heritage craft without
            giving up ease, movement, or modern styling. Each edit is built around real occasions:
            pheras, sangeet nights, family festivals, formal dinners, and destination celebrations.
          </p>
          <p>
            The atelier works with embroiderers, pattern masters, and drape specialists to refine
            every piece from first sketch to final packaging. The result is occasionwear that feels
            expressive, polished, and deeply personal.
          </p>
        </div>
      </div>
    </section>
  );
}
