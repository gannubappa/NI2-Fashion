import { Star } from "lucide-react";

import { SectionHeading } from "@/components/common/section-heading";
import { testimonials } from "@/data/catalog";

export function SocialProof() {
  return (
    <section className="bg-ni2-ivory py-20">
      <div className="container">
        <SectionHeading
          eyebrow="Testimonials"
          title="Loved by women dressing for meaningful moments"
        />
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article key={testimonial.name} className="border border-ni2-ink/10 bg-white p-8 shadow-sm">
              <div className="flex gap-1 text-ni2-gold">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star key={index} className="size-4 fill-current" />
                ))}
              </div>
              <blockquote className="mt-6 font-serif text-2xl leading-9 text-ni2-ink">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <div className="mt-7 text-sm">
                <p className="font-semibold text-ni2-ink">{testimonial.name}</p>
                <p className="text-muted-foreground">
                  {testimonial.city} | {testimonial.occasion}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
