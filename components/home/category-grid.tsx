import Image from "next/image";
import Link from "next/link";

import { SectionHeading } from "@/components/common/section-heading";
import { categories } from "@/data/catalog";

export function CategoryGrid() {
  return (
    <section className="bg-ni2-ivory py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Shop by Category"
          title="Signature silhouettes for every celebration"
          description="Explore carefully curated categories spanning bridal couture, festive dressing, everyday luxe, and statement accessories."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/categories/${category.slug}`}
              className="group grid grid-cols-[136px_1fr] overflow-hidden border border-ni2-ink/10 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-luxury"
            >
              <div className="relative min-h-44 overflow-hidden">
                <Image
                  src={category.image}
                  alt={category.title}
                  fill
                  sizes="136px"
                  className="object-cover transition duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-col justify-between p-5">
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-ni2-ink">
                    {category.title}
                  </h3>
                  <p className="mt-2 text-sm leading-6 text-muted-foreground">
                    {category.description}
                  </p>
                </div>
                <p className="mt-5 text-xs font-bold uppercase tracking-[0.18em] text-ni2-gold">
                  {category.itemCount} pieces
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
