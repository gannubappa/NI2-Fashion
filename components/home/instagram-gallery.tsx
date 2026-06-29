import Image from "next/image";
import Link from "next/link";
import { Camera } from "lucide-react";

const instagramImages = [
  "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=600&q=80",
  "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=600&q=80"
];

export function InstagramGallery() {
  return (
    <section className="bg-white py-20">
      <div className="container">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-ni2-gold">
              Instagram Gallery
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-ni2-ink md:text-5xl">
              Styled by the NI2 community
            </h2>
          </div>
          <Link
            href="https://instagram.com/ni2fashion"
            className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-ni2-royal"
          >
            <Camera className="size-4" />
            @ni2fashion
          </Link>
        </div>
        <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-5">
          {instagramImages.map((image, index) => (
            <div key={image} className="relative aspect-square overflow-hidden bg-ni2-ivory">
              <Image
                src={image}
                alt={`NI2 Fashion Instagram look ${index + 1}`}
                fill
                sizes="(min-width: 768px) 20vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
