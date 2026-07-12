import { ArrowRight } from 'lucide-react';

import { Link } from '@/core/i18n/navigation';
import { envConfigs } from '@/config';
import { cn } from '@/lib/utils';
import { m } from '@/paraglide/messages.js';
import { buttonVariants } from '@/components/ui/button';

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden px-4 pt-24 pb-20 sm:pt-32 sm:pb-28">
      <div className="bg-primary/10 absolute -top-40 -left-32 size-[32rem] rounded-full blur-3xl" />
      <div className="bg-accent absolute right-0 bottom-0 size-[28rem] rounded-full blur-3xl" />
      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1fr_0.92fr]">
        <div className="space-y-8 text-center lg:text-left">
          <p className="text-muted-foreground text-xs tracking-[0.25em] uppercase">
            {envConfigs.app_name}
          </p>
          <h1 className="text-foreground font-serif text-5xl leading-[1.06] font-normal tracking-tight sm:text-6xl lg:text-7xl">
            {m['landing.hero.headline']()}
          </h1>
          <p className="text-muted-foreground mx-auto max-w-2xl text-lg leading-relaxed sm:text-xl lg:mx-0">
            {m['landing.hero.subheadline']()}
          </p>

          <div className="flex items-center justify-center gap-3 pt-2 lg:justify-start">
            <Link
              href="/settings"
              className={cn(
                buttonVariants({ size: 'lg' }),
                'h-12 gap-2 rounded-full px-8'
              )}
            >
              {m['landing.hero.cta']()}
              <ArrowRight className="size-4" />
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-xl">
          <div className="bg-card shadow-primary/15 rotate-2 overflow-hidden rounded-[2.5rem] border p-3 shadow-2xl transition-transform duration-500 hover:rotate-0">
            <img
              src="/imgs/generated/ai-story-book-hero-1783819075400.png"
              alt={m['landing.hero.image_alt']()}
              className="aspect-[4/3] w-full rounded-[2rem] object-cover"
              width={1280}
              height={960}
            />
          </div>
          <div className="bg-card absolute -bottom-5 -left-3 rounded-2xl border px-4 py-3 shadow-lg sm:-left-8">
            <p className="text-xs font-medium">
              {m['landing.hero.sample_label']()}
            </p>
            <p className="text-muted-foreground mt-1 text-xs">
              {m['landing.hero.sample_value']()}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
