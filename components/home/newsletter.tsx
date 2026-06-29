import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Newsletter() {
  return (
    <section className="bg-ni2-purple px-4 py-16 text-white">
      <div className="container border border-white/15 bg-white/10 p-8 backdrop-blur-xl md:p-12">
        <div className="grid items-center gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-ni2-gold">
              Newsletter
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold md:text-5xl">
              Receive the next NI2 drop before it opens publicly.
            </h2>
          </div>
          <form className="grid gap-3 sm:grid-cols-[1fr_auto]">
            <Input
              type="email"
              placeholder="Email address"
              className="border-white/20 bg-white text-ni2-ink"
              aria-label="Email address"
            />
            <Button type="submit">Subscribe</Button>
          </form>
        </div>
      </div>
    </section>
  );
}
