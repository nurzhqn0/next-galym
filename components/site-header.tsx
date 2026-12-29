import Link from "next/link";
import { currentUser } from "@/lib/auth/guard";
import type { Locale } from "@/lib/locale";
import type { Dict } from "@/app/[lang]/dictionaries/en";
import { LangSwitch } from "./lang-switch";
import { LogoutButton } from "./logout-button";
import { MobileMenu } from "./mobile-menu";
import { NavLink } from "./nav-link";
import { Logo } from "./logo";

export async function SiteHeader({ lang, t }: { lang: Locale; t: Dict }) {
  const user = await currentUser();
  const items = [
    { href: `/${lang}#about`, label: t.nav.about },
    { href: `/${lang}#news`, section: `/${lang}/news`, label: t.nav.news },
    { href: `/${lang}/applications`, label: t.nav.applications },
    { href: `/${lang}/archives`, label: t.nav.archives },
  ];
  const account = user
    ? { href: `/${lang}/account`, label: t.nav.account }
    : { href: `/${lang}/login`, label: t.nav.login };
  const admin = user && user.role !== "user" ? { href: `/${lang}/admin/news`, section: `/${lang}/admin`, label: t.nav.admin } : null;

  const brand = (
    <Link href={`/${lang}`} aria-label={t.nav.home} className="block w-44 shrink-0 md:w-56">
      <Logo tone="crimson" label="Next Galym" className="h-auto w-full" />
    </Link>
  );
  const logout = { lang, label: t.auth.logout, errorText: t.auth.errors.generic };
  const menuLink = "field label min-h-14 text-xl";

  return (
    <header className="relative pl-4 pr-4 pt-4 md:pl-8 md:pr-8">
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4">
        {brand}

        {/* Desktop: the sheet's field band. Tight padding so the signed-in admin's Kazakh band fits at 1280px. */}
        <nav aria-label="Main" className="hidden items-center gap-1.5 xl:flex [&_.field]:px-2.5">
          {items.map((i) => (
            <NavLink key={i.href} {...i} className="field label">
              {i.label}
            </NavLink>
          ))}
          {admin && (
            <NavLink {...admin} className="field label">
              {admin.label}
            </NavLink>
          )}
          <NavLink {...account} className="field field-solid label">
            {account.label}
          </NavLink>
          {user && (
            <div className="relative">
              <LogoutButton {...logout} errorClassName="absolute right-0 top-full z-30 w-max max-w-[18rem]" />
            </div>
          )}
        </nav>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block">
            <LangSwitch lang={lang} label={t.nav.language} />
          </div>
          <MobileMenu label={t.nav.menu} closeLabel={t.nav.close} brand={brand}>
            <nav aria-label="Main" className="mt-3 grid gap-3">
              {items.map((i) => (
                <NavLink key={i.href} {...i} className={menuLink}>
                  {i.label}
                </NavLink>
              ))}
              {admin && (
                <NavLink {...admin} className={menuLink}>
                  {admin.label}
                </NavLink>
              )}
              <NavLink {...account} className={`field-solid ${menuLink}`}>
                {account.label}
              </NavLink>
            </nav>
            <div className="pt-3">
              <LangSwitch lang={lang} label={t.nav.language} />
            </div>
            {user && (
              <div className="mt-auto border-t-[1.5px] border-ink pt-5">
                <LogoutButton {...logout} className="min-h-14 w-full justify-center text-xl" />
              </div>
            )}
          </MobileMenu>
        </div>
      </div>
    </header>
  );
}
