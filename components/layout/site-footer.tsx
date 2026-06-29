import Link from "next/link";
import { Camera, Mail, MapPin, Phone } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { megaMenu } from "@/data/navigation";
import { siteConfig } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-ni2-ink text-white">
      <div className="container grid gap-12 py-16 lg:grid-cols-[1.2fr_2fr_1fr]">
        <div>
          <Link href="/" className="inline-block" aria-label="NI2 Fashion home">
            <span className="block font-serif text-4xl font-semibold">NI2</span>
            <span className="block text-xs font-semibold uppercase tracking-[0.32em] text-ni2-gold">
              Fashion
            </span>
          </Link>
          <p className="mt-6 max-w-sm text-sm leading-7 text-white/70">{siteConfig.tagline}</p>
          <div className="mt-7 space-y-3 text-sm text-white/70">
            <p className="flex items-center gap-3">
              <MapPin className="size-4 text-ni2-gold" />
              {siteConfig.contact.address}
            </p>
            <p className="flex items-center gap-3">
              <Phone className="size-4 text-ni2-gold" />
              {siteConfig.contact.phone}
            </p>
            <p className="flex items-center gap-3">
              <Mail className="size-4 text-ni2-gold" />
              {siteConfig.contact.email}
            </p>
          </div>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {megaMenu.map((group) => (
            <div key={group.heading}>
              <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-ni2-gold">
                {group.heading}
              </h3>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-white/70 transition hover:text-white">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div>
          <h3 className="font-serif text-2xl font-semibold">Private Preview</h3>
          <p className="mt-4 text-sm leading-6 text-white/70">
            Receive early access to bridal drops, festive edits, and atelier appointments.
          </p>
          <form className="mt-6 space-y-3">
            <Input
              type="email"
              placeholder="Email address"
              className="border-white/20 bg-white/10 text-white placeholder:text-white/50"
              aria-label="Email address"
            />
            <Button type="submit" className="w-full">
              Join Newsletter
            </Button>
          </form>
          <Link
            href={siteConfig.socials.instagram}
            className="mt-6 inline-flex items-center gap-2 text-sm text-white/70 transition hover:text-ni2-gold"
          >
            <Camera className="size-4" />
            Follow NI2 on Instagram
          </Link>
        </div>
      </div>
      <div className="border-t border-white/10 py-5">
        <div className="container flex flex-col gap-3 text-xs text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>Copyright 2026 NI2 Fashion. All rights reserved.</p>
          <div className="flex gap-5">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/shipping-returns">Shipping and Returns</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
