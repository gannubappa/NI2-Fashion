import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

export function EditorialSection() {
  return (
    <section className="bg-royal-radial py-20 text-white">
      <div className="container grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-ni2-gold">
            Luxury Editorial
          </p>
          <h2 className="mt-5 font-serif text-4xl font-semibold md:text-6xl">
            How to build a wedding wardrobe that travels across rituals.
          </h2>
          <p className="mt-6 text-lg leading-8 text-white/74">
            Our stylists pair heirloom craft with practical movement, breathable linings, and
            repeatable styling so every investment piece earns its place beyond one event.
          </p>
          <div className="mt-8 grid gap-4 text-sm text-white/72 sm:grid-cols-3">
            <p className="border-l border-ni2-gold pl-4">Blouse and dupatta styling notes</p>
            <p className="border-l border-ni2-gold pl-4">Jewellery and potli pairing edits</p>
            <p className="border-l border-ni2-gold pl-4">Event-wise packing checklist</p>
          </div>
          <Button asChild className="mt-9">
            <Link href="/editorial/wedding-wardrobe">Read the Editorial</Link>
          </Button>
        </div>
        <div className="relative min-h-[560px] overflow-hidden shadow-luxury">
          <Image
            src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1100&q=85"
            alt="Luxury editorial styling for NI2 Fashion occasionwear"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
    </section>
  );
}
