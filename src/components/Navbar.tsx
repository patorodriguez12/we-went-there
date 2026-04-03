"use client";

import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import React from "react";
import styles from "./Navbar.module.css";

export default function Navbar() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    router.replace(pathname, { locale: locale === "es" ? "en" : "es" });
  };

  return (
    <nav className="relative bg-[#080c14] border-b border-white/[0.07] px-8 overflow-hidden">
      <div className={styles.scanline} />

      <div className="max-w-[1200px] mx-auto flex items-center justify-between h-16 relative">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 no-underline group">
          <div className="w-8 h-8 border border-[rgba(180,200,255,0.4)] rounded-full flex items-center justify-center relative">
            <div className={styles.orbit}>
              <div className={styles.orbitDot} />
            </div>
            <div className="w-2.5 h-2.5 bg-[rgba(150,180,255,0.6)] rounded-full" />
          </div>
          <div className="flex flex-col leading-none">
            <span
              className="text-xl font-bold tracking-widest text-[#e8eef8] uppercase"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              WeWentThere
            </span>
            <span
              className="text-[9px] text-[rgba(150,180,255,0.55)] tracking-[0.15em] uppercase mt-0.5"
              style={{ fontFamily: "'Share Tech Mono', monospace" }}
            >
              Apollo 11 · Jul 1969 · Mare Tranquillitatis
            </span>
          </div>
        </Link>

        {/* Links */}
        <ul className="flex items-center gap-0.5 list-none m-0 p-0">
          {[
            { href: "/", label: t("home") },
            { href: "/physics", label: t("physics") },
            { href: "/evidence", label: t("evidence") },
          ].map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-[rgba(200,215,240,0.6)] hover:text-[#e8eef8] hover:bg-[rgba(120,160,255,0.08)] text-[13px] font-semibold tracking-[0.1em] uppercase px-3.5 py-1.5 rounded-sm transition-all duration-200 no-underline"
                style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
              >
                {label}
              </Link>
            </li>
          ))}

          {/* Conspiracies — toque paródico */}
          <li>
            <Link
              href="/myths"
              className="text-[rgba(255,200,80,0.6)] hover:text-[rgba(255,200,80,1)] hover:bg-[rgba(255,200,80,0.06)] text-[13px] font-semibold tracking-[0.1em] uppercase px-3.5 py-1.5 rounded-sm transition-all duration-200 no-underline"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              {t("myths")}
              <span
                className="ml-1 text-[8px] bg-[rgba(255,180,0,0.15)] text-[rgba(255,200,80,0.8)] border border-[rgba(255,200,80,0.2)] rounded-sm px-1 py-0.5 tracking-[0.05em] align-middle"
                style={{ fontFamily: "'Share Tech Mono', monospace" }}
              >
                {t("declassified")}
              </span>
            </Link>
          </li>

          <li>
            <Link
              href="/sources"
              className="text-[rgba(200,215,240,0.6)] hover:text-[#e8eef8] hover:bg-[rgba(120,160,255,0.08)] text-[13px] font-semibold tracking-[0.1em] uppercase px-3.5 py-1.5 rounded-sm transition-all duration-200 no-underline"
              style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
            >
              {t("sources")}
            </Link>
          </li>
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <span
            className="text-[9px] text-[rgba(100,200,120,0.6)] border border-[rgba(100,200,120,0.2)] px-2 py-1 rounded-sm tracking-[0.1em] uppercase"
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            {t("missionActive")}
          </span>

          <button
            onClick={toggleLocale}
            className="flex items-center gap-1 bg-white/[0.04] border border-white/10 rounded px-1.5 py-1 cursor-pointer"
          >
            {(["es", "en"] as const).map((lang, i) => (
              <React.Fragment key={lang}>
                {i === 1 && <div className="w-px h-3 bg-white/10" />}
                <span
                  className={`text-[11px] tracking-[0.08em] uppercase px-1.5 py-0.5 rounded-sm transition-all duration-150 ${
                    locale === lang
                      ? "bg-[rgba(120,160,255,0.15)] text-[#a8c4ff] border border-[rgba(120,160,255,0.25)]"
                      : "text-[rgba(200,215,240,0.4)]"
                  }`}
                  style={{ fontFamily: "'Share Tech Mono', monospace" }}
                >
                  {lang.toUpperCase()}
                </span>
              </React.Fragment>
            ))}
          </button>
        </div>
      </div>
      <div className={styles.bottomLine} />
    </nav>
  );
}
