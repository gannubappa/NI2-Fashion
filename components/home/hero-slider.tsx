"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { Autoplay, EffectFade, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import { Button } from "@/components/ui/button";
import { heroSlides } from "@/data/catalog";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/pagination";

export function HeroSlider() {
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!frameRef.current) return;
    gsap.fromTo(
      frameRef.current.querySelectorAll("[data-hero-copy]"),
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.12, ease: "power3.out", delay: 0.2 }
    );
  }, []);

  return (
    <section ref={frameRef} className="relative min-h-screen overflow-hidden bg-ni2-ink text-white">
      <Swiper
        modules={[Autoplay, EffectFade, Pagination]}
        effect="fade"
        loop
        autoplay={{ delay: 5200, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        className="h-screen min-h-[720px]"
      >
        {heroSlides.map((slide) => (
          <SwiperSlide key={slide.title}>
            <div className="relative h-screen min-h-[720px]">
              <Image
                src={slide.image}
                alt={slide.title}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ni2-ink/95 via-ni2-royal/60 to-ni2-purple/20 md:bg-gradient-to-r md:from-ni2-ink/90 md:via-ni2-royal/55 md:to-ni2-purple/25" />
              <div className="container relative z-10 flex h-full items-end pb-44 pt-28 md:items-center md:pb-32">
                <div className="max-w-3xl">
                  <p
                    data-hero-copy
                    className="text-xs font-bold uppercase tracking-[0.34em] text-ni2-gold md:text-sm"
                  >
                    {slide.eyebrow}
                  </p>
                  <h1
                    data-hero-copy
                    className="mt-5 max-w-5xl font-serif text-4xl font-semibold leading-[1.05] sm:text-5xl md:mt-6 md:text-6xl xl:text-7xl"
                  >
                    {slide.title}
                  </h1>
                  <p data-hero-copy className="mt-5 max-w-2xl text-base leading-7 text-white/78 md:mt-6 md:text-lg md:leading-8">
                    {slide.description}
                  </p>
                  <div data-hero-copy className="mt-7 flex flex-col gap-3 sm:flex-row md:mt-9">
                    <Button asChild>
                      <Link href={slide.href}>Explore Collection</Link>
                    </Button>
                    <Button asChild variant="outline">
                      <Link href="/appointments">Book Styling Appointment</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/15 bg-white/10 backdrop-blur-xl">
        <div className="container grid gap-4 py-5 text-sm text-white/75 md:grid-cols-3">
          <p>
            <span className="text-ni2-gold">Atelier Fit:</span> size guidance and alteration support
          </p>
          <p>
            <span className="text-ni2-gold">India Shipping:</span> secure packaging for delicate work
          </p>
          <p>
            <span className="text-ni2-gold">Occasion Desk:</span> styling across wedding events
          </p>
        </div>
      </div>
    </section>
  );
}
