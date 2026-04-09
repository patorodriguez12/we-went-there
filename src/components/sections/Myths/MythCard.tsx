"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import type { Myth } from "@/data/myths";
import { myths } from '@/data/myths';
import styles from "./Myths.module.css";

const categoryColors = {
  physics:
    "text-[rgba(120,160,255,0.7)] border-[rgba(120,160,255,0.2)] bg-[rgba(120,160,255,0.06)]",
  photos:
    "text-[rgba(255,200,80,0.7)] border-[rgba(255,200,80,0.2)] bg-[rgba(255,200,80,0.06)]",
  technology:
    "text-[rgba(100,200,120,0.7)] border-[rgba(100,200,120,0.2)] bg-[rgba(100,200,120,0.06)]",
  people:
    "text-[rgba(200,140,255,0.7)] border-[rgba(200,140,255,0.2)] bg-[rgba(200,140,255,0.06)]",
};

const ridiculousness = [1, 2, 3, 4, 5];

const mono = { fontFamily: "'Share Tech Mono', monospace" };
const condensed = { fontFamily: "'Barlow Condensed', sans-serif" };

export default function MythCard({ myth }: { myth: Myth }) {
  const t = useTranslations("myths");
  const [open, setOpen] = useState(false);

  return (
    <div className={`${styles.card} ${open ? styles.cardOpen : ""}`}>
      {/* Header — siempre visible */}
      <button className={styles.cardHeader} onClick={() => setOpen(!open)}>
        <div className="flex items-start gap-4 flex-1 text-left">
          <span
            className="text-[rgba(150,170,210,0.2)] text-[40px] font-extrabold leading-none mt-1 select-none"
            style={condensed}
          >
            {String(myths.indexOf(myth) + 1).padStart(2, "0")}
          </span>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <span
                className={`text-[9px] px-2 py-0.5 rounded-sm border tracking-[0.1em] uppercase ${categoryColors[myth.category]}`}
                style={mono}
              >
                {t(`category.${myth.category}`)}
              </span>
              <span
                className="text-[9px] text-[rgba(255,100,100,0.5)] border border-[rgba(255,100,100,0.15)] bg-[rgba(255,100,100,0.04)] px-2 py-0.5 rounded-sm tracking-[0.1em] uppercase"
                style={mono}
              >
                {t("debunked")}
              </span>
            </div>
            <p
              className="text-base font-semibold text-[rgba(200,215,240,0.9)] tracking-[0.02em] leading-snug"
              style={condensed}
            >
              {t(`myth.${myth.id}.claim`)}
            </p>
          </div>
        </div>

        {/* Ridiculousness meter */}
        <div className="flex flex-col items-center gap-1.5 ml-4 flex-shrink-0">
          <span
            className="text-[8px] text-[rgba(150,170,210,0.3)] tracking-[0.1em] uppercase"
            style={mono}
          >
            {t("ridiculousness")}
          </span>
          <div className="flex gap-1">
            {ridiculousness.map((n) => (
              <div
                key={n}
                className={`w-1.5 h-5 rounded-sm ${
                  n <= myth.level
                    ? "bg-[rgba(255,200,80,0.7)]"
                    : "bg-[rgba(255,255,255,0.06)]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Toggle */}
        <div className={`${styles.toggle} ${open ? styles.toggleOpen : ""}`}>
          <span style={mono}>+</span>
        </div>
      </button>

      {/* Body — expandible */}
      {open && (
        <div className={styles.cardBody}>
          {/* Claim conspiranoico */}
          <div className={styles.claimBlock}>
            <span
              className="text-[9px] text-[rgba(255,150,100,0.5)] tracking-[0.15em] uppercase block mb-2"
              style={mono}
            >
              {t("theySay")}
            </span>
            <p className="text-sm text-[rgba(200,215,240,0.6)] leading-relaxed italic">
              {t(`myth.${myth.id}.full`)}
            </p>
          </div>

          {/* Refutación */}
          <div className={styles.refutationBlock}>
            <span
              className="text-[9px] text-[rgba(100,200,120,0.6)] tracking-[0.15em] uppercase block mb-2"
              style={mono}
            >
              {t("reality")}
            </span>
            <p className="text-sm text-[rgba(200,215,240,0.85)] leading-relaxed">
              {t(`myth.${myth.id}.refutation`)}
            </p>
          </div>

          {/* Footer con fuente */}
          <div className={styles.cardFooter}>
            <span
              className="text-[9px] text-[rgba(150,170,210,0.3)] tracking-[0.1em] uppercase"
              style={mono}
            >
              {t("source")}:
            </span>
            <a
              href={t(`myth.${myth.id}.sourceUrl`)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[9px] text-[rgba(120,160,255,0.5)] hover:text-[rgba(120,160,255,0.9)] tracking-[0.08em] transition-colors"
              style={mono}
            >
              {t(`myth.${myth.id}.sourceName`)}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
