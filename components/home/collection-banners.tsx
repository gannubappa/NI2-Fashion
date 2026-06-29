import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { featuredCollections } from "@/data/catalog";

export function CollectionBanners() {
  return (
    <section className="bg-white py-16">
      <div className="container grid gap-5 lg:grid-cols-3">
        {featuredCollections.map((collection) => (
          <Link
            key={collection.title}
            href={collection.href}
            className="group relative min-h-[420px] overflow-hidden bg-ni2-ink text-white"
          >
            <Image
              src={collection.image}
              alt={collection.title}
              fill
              sizes="(min-width: 1024px) 33vw, 100vw"
              className="object-cover transition duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ni2-ink/88 via-ni2-ink/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8">
              <p className="text-xs font-bold uppercase tracking-[0.24em] text-ni2-gold">
                {collection.eyebrow}
              </p>
              <h2 className="mt-3 font-serif text-3xl font-semibold">{collection.title}</h2>
              <p className="mt-3 text-sm leading-6 text-white/75">{collection.description}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-ni2-gold">
                Shop Now <ArrowUpRight className="size-4" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
