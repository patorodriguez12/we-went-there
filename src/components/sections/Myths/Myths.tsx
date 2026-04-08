"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { myths } from "@/data/myths";
import MythCard from "./MythCard";
import styles from "./Myths.module.css";

type Category = "all" | "physics" | "photos" | "technology" | "people";

const mono = { fontFamily: "'Share Tech Mono', monospace" };
const condensed = { fontFamily: "'Barlow Condensed', sans-serif" };

export default function Myths() {
  const t = useTranslations("myths");
  const [activeFilter, setActiveFilter] = useState<Category>("all");

  const filtered =
    activeFilter === "all"
      ? myths
      : myths.filter((m) => m.category === activeFilter);

  const filters: Category[] = [
    "all",
    "physics",
    "photos",
    "technology",
    "people",
  ];

  return (
    <section className={styles.section} style={condensed}>
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <div
          className="flex items-center gap-2 mb-3 text-[rgba(255,200,80,0.6)] tracking-[0.25em] uppercase"
          style={{ ...mono, fontSize: "10px" }}
        >
          <span className="inline-block w-5 h-px bg-[rgba(255,200,80,0.3)]" />
          {t("sectionLabel")}
        </div>
        <h2 className="text-[clamp(36px,5vw,56px)] font-extrabold uppercase text-[#e8eef8] leading-none mb-2 tracking-wide">
          {t("title")}{" "}
          <span
            className="text-transparent"
            style={{ WebkitTextStroke: "1px rgba(255,200,80,0.35)" }}
          >
            {t("titleAccent")}
          </span>
        </h2>
        <p className="text-base font-light text-[rgba(180,200,240,0.5)] tracking-[0.03em] mb-10 max-w-lg">
          {t("description")}
        </p>

        {/* Filtros */}
        <div className={styles.filterBar}>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`${styles.filterBtn} ${activeFilter === f ? styles.filterBtnActive : ""}`}
            >
              {t(`filter.${f}`)} {f === "all" && `(${myths.length})`}
            </button>
          ))}
        </div>

        {/* Cards */}
        <div className={styles.grid}>
          {filtered.map((myth) => (
            <MythCard key={myth.id} myth={myth} />
          ))}
        </div>

        {/* Nota al pie paródica */}
        <p
          className="text-center text-[10px] text-[rgba(150,170,210,0.2)] tracking-[0.1em] mt-8"
          style={mono}
        >
          {t("footerNote")}
        </p>
      </div>
    </section>
  );
}
