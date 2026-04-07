"use client";

import { useEffect, useRef } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import styles from "./Hero.module.css";

export default function Hero() {
  const t = useTranslations("hero");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = heroRef.current;
    if (!canvas || !hero) return;

    const ctx = canvas.getContext("2d")!;
    let animId: number;

    const resize = () => {
      canvas.width = hero.offsetWidth;
      canvas.height = hero.offsetHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 180 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() * 1.2 + 0.2,
      a: Math.random() * 0.7 + 0.1,
      speed: Math.random() * 0.0003 + 0.0001,
      phase: Math.random() * Math.PI * 2,
    }));

    const draw = (t: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach((s) => {
        const alpha =
          s.a * (0.6 + 0.4 * Math.sin(t * s.speed * 1000 + s.phase));
        ctx.beginPath();
        ctx.arc(s.x * canvas.width, s.y * canvas.height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(200,220,255,${alpha})`;
        ctx.fill();
      });
      animId = requestAnimationFrame(draw);
    };
    animId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative bg-[#060a12] min-h-screen flex items-center justify-center overflow-hidden"
      style={{ fontFamily: "'Barlow Condensed', sans-serif" }}
    >
      <canvas ref={canvasRef} className={styles.stars} />
      <div className={styles.grid} />

      {/* Contenido central */}
      <div className="relative z-10 text-center px-8 py-20 max-w-4xl mx-auto">
        {/* Mission ID */}
        <div
          className="flex items-center justify-center gap-2.5 mb-8 text-[rgba(100,200,120,0.7)] tracking-[0.2em] uppercase"
          style={{
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "11px",
          }}
        >
          <div className={styles.missionDot} />
          {t("missionId")}
          <div className={styles.missionDot} />
        </div>

        {/* Título */}
        <h1 className="text-[clamp(52px,8vw,96px)] font-extrabold leading-[0.95] tracking-tight uppercase text-[#e8eef8] m-0 mb-4">
          {t("titleLine1")}
          <br />
          <span className={styles.titleAccent}>{t("titleLine2")}</span>
          <br />
          {t("titleLine3")}
        </h1>

        {/* Subtítulo */}
        <p className="text-lg font-light text-[rgba(180,200,240,0.65)] tracking-[0.04em] max-w-xl mx-auto mb-10 leading-relaxed">
          {t("subtitle")}
          <br />
          <span className="text-[rgba(255,200,80,0.8)]">
            {t("subtitleJoke")}
          </span>
        </p>

        {/* CTAs */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <Link
            href="/evidence"
            className="bg-[rgba(150,180,255,0.12)] border border-[rgba(150,180,255,0.3)] text-[#c8d8ff] hover:bg-[rgba(150,180,255,0.2)] hover:border-[rgba(150,180,255,0.5)] hover:text-[#e8eef8] text-[13px] font-semibold tracking-[0.12em] uppercase px-7 py-2.5 rounded-sm transition-all duration-200 no-underline"
          >
            {t("cta")}
          </Link>
          <Link
            href="/myths"
            className="bg-transparent border border-[rgba(255,200,80,0.25)] text-[rgba(255,200,80,0.7)] hover:border-[rgba(255,200,80,0.5)] hover:text-[rgba(255,200,80,1)] hover:bg-[rgba(255,200,80,0.05)] text-[11px] tracking-[0.12em] uppercase px-6 py-2.5 rounded-sm transition-all duration-200 no-underline"
            style={{ fontFamily: "'Share Tech Mono', monospace" }}
          >
            [ {t("ctaMyths")} ]
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-10 z-10">
        {[
          { number: "384,400", label: t("statKm") },
          { number: "21:36", label: t("statHours") },
          { number: "400K", label: t("statPeople") },
          { number: "0", label: t("statConspiracies") },
        ].map((stat, i, arr) => (
          <div key={stat.label} className="flex items-center gap-10">
            <div className="text-center">
              <span
                className="block text-[20px] text-[rgba(180,210,255,0.9)] tracking-[0.05em]"
                style={{ fontFamily: "'Share Tech Mono', monospace" }}
              >
                {stat.number}
              </span>
              <span
                className="block text-[10px] text-[rgba(150,170,210,0.45)] tracking-[0.15em] uppercase mt-0.5"
                style={{ fontFamily: "'Share Tech Mono', monospace" }}
              >
                {stat.label}
              </span>
            </div>
            {i < arr.length - 1 && <div className="w-px h-8 bg-white/[0.08]" />}
          </div>
        ))}
      </div>

      {/* Scroll hint */}
      <span
        className={`${styles.scrollHint} text-[9px] text-[rgba(150,170,210,0.3)] tracking-[0.15em] uppercase z-10`}
        style={{ fontFamily: "'Share Tech Mono', monospace" }}
      >
        scroll ↓
      </span>
    </section>
  );
}
