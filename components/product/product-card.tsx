import Image from "next/image";
import Link from "next/link";
import { Heart, Star } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { ProductCard as ProductCardType } from "@/types/catalog";
import { formatPrice } from "@/utils/formatters";

type ProductCardProps = {
  product: ProductCardType;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group relative bg-white">
      <Link href={`/products/${product.id}`} className="block overflow-hidden bg-ni2-ivory">
        <div className="relative aspect-[3/4]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-105"
          />
          {product.badge ? <Badge className="absolute left-4 top-4 bg-white/85">{product.badge}</Badge> : null}
        </div>
      </Link>
      <Button
        variant="ghost"
        size="icon"
        className="absolute right-4 top-4 bg-white/85 text-ni2-ink backdrop-blur hover:text-ni2-gold"
        aria-label={`Add ${product.name} to wishlist`}
      >
        <Heart className="size-4" />
      </Button>
      <div className="border border-t-0 border-ni2-ink/10 p-5">
        <div className="flex items-center justify-between gap-3 text-xs uppercase tracking-[0.16em] text-muted-foreground">
          <span>{product.category}</span>
          <span className="inline-flex items-center gap-1 text-ni2-gold">
            <Star className="size-3 fill-current" />
            {product.rating}
          </span>
        </div>
        <h3 className="mt-3 min-h-12 font-serif text-xl font-semibold text-ni2-ink">
          <Link href={`/products/${product.id}`}>{product.name}</Link>
        </h3>
        <div className="mt-4 flex items-end justify-between gap-4">
          <div>
            <p className="font-semibold text-ni2-ink">{formatPrice(product.price)}</p>
            {product.originalPrice ? (
              <p className="text-sm text-muted-foreground line-through">
                {formatPrice(product.originalPrice)}
              </p>
            ) : null}
          </div>
          <div className="flex gap-1.5" aria-label="Available colors">
            {product.colors.map((color) => (
              <span
                key={color}
                className="size-4 rounded-full border border-ni2-ink/10"
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
