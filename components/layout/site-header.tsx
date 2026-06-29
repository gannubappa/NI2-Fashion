"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Menu, Search, ShoppingBag, User, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { megaMenu, primaryNavigation } from "@/data/navigation";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
        scrolled
          ? "border-ni2-ink/10 bg-white/90 text-ni2-ink shadow-luxury backdrop-blur-xl"
          : "border-white/15 bg-white/10 text-white backdrop-blur-md"
      )}
      onMouseLeave={() => setMegaOpen(false)}
    >
      <div className="container flex h-20 items-center justify-between gap-6">
        <div className="flex items-center gap-4 lg:hidden">
          <MobileMenu />
        </div>

        <Link href="/" className="group shrink-0" aria-label="NI2 Fashion home">
          <span className="block font-serif text-3xl font-semibold tracking-wide">NI2</span>
          <span className="block text-[10px] font-semibold uppercase tracking-[0.32em] text-ni2-gold">
            Fashion
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Primary navigation">
          <button
            type="button"
            className="text-sm font-semibold uppercase tracking-[0.18em] transition hover:text-ni2-gold"
            onMouseEnter={() => setMegaOpen(true)}
            onFocus={() => setMegaOpen(true)}
          >
            Shop
          </button>
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold uppercase tracking-[0.18em] transition hover:text-ni2-gold"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden min-w-72 items-center gap-2 rounded-full border border-current/15 bg-white/10 px-4 py-2 backdrop-blur lg:flex">
          <Search className="size-4 text-ni2-gold" />
          <input
            className="w-full bg-transparent text-sm outline-none placeholder:text-current/60"
            placeholder="Search sarees, lehengas"
            aria-label="Search products"
          />
        </div>

        <div className="flex items-center gap-1">
          <HeaderIcon label="Search" className="lg:hidden">
            <Search className="size-5" />
          </HeaderIcon>
          <HeaderIcon label="Wishlist">
            <Heart className="size-5" />
          </HeaderIcon>
          <HeaderIcon label="Account">
            <User className="size-5" />
          </HeaderIcon>
          <HeaderIcon label="Cart">
            <ShoppingBag className="size-5" />
          </HeaderIcon>
        </div>
      </div>

      <AnimatePresence>
        {megaOpen ? (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="hidden border-t border-ni2-ink/10 bg-white/95 text-ni2-ink shadow-luxury backdrop-blur-xl lg:block"
          >
            <div className="container grid grid-cols-[1.2fr_repeat(4,1fr)] gap-8 py-10">
              <div className="bg-royal-radial p-8 text-white">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-ni2-gold">
                  NI2 Occasion Desk
                </p>
                <h2 className="mt-4 font-serif text-4xl font-semibold">
                  Find the outfit around the moment.
                </h2>
                <p className="mt-4 text-sm leading-6 text-white/75">
                  Curated edits for brides, sisters, hosts, and guests with styling help from our
                  atelier team.
                </p>
                <Button asChild className="mt-7" size="sm">
                  <Link href="/collections/wedding">Shop Wedding Edit</Link>
                </Button>
              </div>
              {megaMenu.map((group) => (
                <div key={group.heading}>
                  <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-ni2-gold">
                    {group.heading}
                  </h3>
                  <ul className="mt-5 space-y-4">
                    {group.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          className="text-sm font-medium text-ni2-ink/75 transition hover:text-ni2-royal"
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}

function HeaderIcon({
  label,
  className,
  children
}: {
  label: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <Button
      variant="ghost"
      size="icon"
      className={cn("rounded-full text-current hover:bg-ni2-gold hover:text-ni2-ink", className)}
      aria-label={label}
    >
      {children}
    </Button>
  );
}

function MobileMenu() {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <Button variant="ghost" size="icon" aria-label="Open menu">
          <Menu className="size-5" />
        </Button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-ni2-ink/50 backdrop-blur-sm" />
        <Dialog.Content className="fixed inset-y-0 left-0 z-50 w-[88vw] max-w-sm bg-white p-6 text-ni2-ink shadow-luxury">
          <div className="flex items-center justify-between">
            <Dialog.Title className="font-serif text-2xl font-semibold">NI2 Fashion</Dialog.Title>
            <Dialog.Close asChild>
              <Button variant="ghost" size="icon" aria-label="Close menu">
                <X className="size-5" />
              </Button>
            </Dialog.Close>
          </div>
          <div className="mt-6 flex items-center gap-2 border border-ni2-ink/10 px-3">
            <Search className="size-4 text-ni2-gold" />
            <Input
              className="border-0 px-0 shadow-none focus-visible:ring-0"
              placeholder="Search NI2 Fashion"
            />
          </div>
          <nav className="mt-8 space-y-7" aria-label="Mobile navigation">
            {megaMenu.map((group) => (
              <div key={group.heading}>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-ni2-gold">
                  {group.heading}
                </p>
                <div className="mt-3 grid gap-3">
                  {group.links.map((link) => (
                    <Dialog.Close asChild key={link.href}>
                      <Link href={link.href} className="text-base font-medium">
                        {link.label}
                      </Link>
                    </Dialog.Close>
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
