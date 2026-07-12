import { m } from '@/paraglide/messages.js';
import { SiteHeader } from '@/components/site-header';

export function Header() {
  const navLinks = [
    { href: '/#features', label: m['landing.nav.features']() },
    { href: '/settings/storybooks', label: m['landing.nav.studio']() },
  ];

  return <SiteHeader navLinks={navLinks} />;
}
