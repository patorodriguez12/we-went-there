import { useTranslations } from "next-intl";
import {
  missionStats,
  missionTimeline,
  crew,
  radioFreqs,
} from "@/data/mission";
import styles from "./MissionNumbers.module.css";

const badgeColors: Record<string, string> = {
  launch:
    "bg-[rgba(120,160,255,0.1)] text-[rgba(120,160,255,0.8)] border-[rgba(120,160,255,0.2)]",
  orbit:
    "bg-[rgba(100,200,120,0.08)] text-[rgba(100,200,120,0.7)] border-[rgba(100,200,120,0.15)]",
  landing:
    "bg-[rgba(255,200,80,0.1)] text-[rgba(255,200,80,0.8)] border-[rgba(255,200,80,0.2)]",
  moonwalk:
    "bg-[rgba(150,180,255,0.1)] text-[rgba(150,180,255,0.8)] border-[rgba(150,180,255,0.2)]",
  return:
    "bg-[rgba(255,120,100,0.08)] text-[rgba(255,150,130,0.7)] border-[rgba(255,120,100,0.15)]",
  surface:
    "bg-[rgba(255,200,80,0.1)] text-[rgba(255,200,80,0.7)] border-[rgba(255,200,80,0.2)]",
};

const mono = { fontFamily: "'Share Tech Mono', monospace" };
const condensed = { fontFamily: "'Barlow Condensed', sans-serif" };

export default function MissionNumbers() {
  const t = useTranslations("mission");

  return (
    <section className={styles.section} style={condensed}>
      <div className="max-w-[1100px] mx-auto">
        {/* Header */}
        <div
          className="flex items-center gap-2 mb-3 text-[rgba(100,200,120,0.6)] tracking-[0.25em] uppercase"
          style={{ ...mono, fontSize: "10px" }}
        >
          <span className="inline-block w-5 h-px bg-[rgba(100,200,120,0.4)]" />
          {t("sourceLabel")}
        </div>
        <h2 className="text-[clamp(36px,5vw,56px)] font-extrabold uppercase text-[#e8eef8] leading-none mb-2 tracking-wide">
          {t("title")}{" "}
          <span
            className="text-transparent"
            style={{ WebkitTextStroke: "1px rgba(150,180,255,0.4)" }}
          >
            {t("titleAccent")}
          </span>
        </h2>
        <p className="text-base font-light text-[rgba(180,200,240,0.5)] tracking-[0.03em] mb-12 max-w-lg">
          {t("description")}
        </p>

        {/* Stats grid */}
        <div className={styles.statsGrid}>
          {missionStats.map((stat) => (
            <div key={stat.key} className={styles.statCard}>
              <span
                className={`${styles.statTag} text-[8px] px-1.5 py-0.5 rounded-sm tracking-[0.1em] border ${
                  stat.verified
                    ? "text-[rgba(100,200,120,0.5)] border-[rgba(100,200,120,0.15)] bg-[rgba(100,200,120,0.04)]"
                    : "text-[rgba(255,100,100,0.5)] border-[rgba(255,100,100,0.15)] bg-[rgba(255,100,100,0.04)]"
                }`}
                style={mono}
              >
                {stat.verified ? t("verified") : t("debunked")}
              </span>
              <div
                className="text-[9px] text-[rgba(150,170,210,0.4)] tracking-[0.18em] uppercase mb-3"
                style={mono}
              >
                {t(`stat.${stat.key}.label`)}
              </div>
              {stat.key === "conspiracies" ? (
                <>
                  <div
                    className={`${styles.strikethrough} text-[28px] leading-none mb-1`}
                    style={mono}
                  >
                    ∞
                  </div>
                  <div
                    className="text-[28px] text-[rgba(100,220,140,0.9)] leading-none mb-2"
                    style={mono}
                  >
                    0
                  </div>
                </>
              ) : (
                <div
                  className={`text-[clamp(22px,3vw,32px)] leading-none mb-2 ${
                    stat.key === "surface"
                      ? "text-[rgba(255,200,80,0.9)]"
                      : stat.key === "samples"
                        ? "text-[rgba(100,220,140,0.9)]"
                        : "text-[rgba(180,210,255,0.95)]"
                  }`}
                  style={mono}
                >
                  {stat.value}
                </div>
              )}
              <div className="text-xs font-light text-[rgba(150,170,210,0.45)] leading-snug tracking-[0.05em]">
                {t(`stat.${stat.key}.sub`)}
              </div>
            </div>
          ))}
        </div>

        {/* Timeline */}
        <div className={styles.timeline}>
          <div
            className="bg-white/[0.02] border-b border-white/[0.05] px-6 py-4 flex justify-between text-[10px] text-[rgba(150,170,210,0.4)] tracking-[0.15em] uppercase"
            style={mono}
          >
            <span>{t("timelineTitle")}</span>
            <span>16–24 Jul 1969</span>
          </div>
          {missionTimeline.map((item) => (
            <div key={item.key} className={styles.timelineRow}>
              <span
                className="text-[12px] text-[rgba(120,160,255,0.6)] tracking-[0.1em]"
                style={mono}
              >
                {item.date}
              </span>
              <span className="text-sm text-[rgba(200,215,240,0.8)] tracking-[0.03em]">
                {t(`timeline.${item.key}`)}
              </span>
              <span
                className={`text-[8px] px-2 py-1 rounded-sm border tracking-[0.08em] uppercase whitespace-nowrap ${badgeColors[item.badge]}`}
                style={mono}
              >
                {t(`badge.${item.badge}`)}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom row */}
        <div className={styles.bottomRow}>
          {/* Crew */}
          <div className={styles.dataBlock}>
            <div
              className={`${styles.dataBlockHeader} text-[10px] text-[rgba(150,170,210,0.4)] tracking-[0.15em] uppercase`}
              style={mono}
            >
              {t("crewTitle")}
            </div>
            {crew.map((member) => (
              <div key={member.nameKey} className={styles.crewRow}>
                <div className={styles.crewAvatar}>
                  <span
                    className="text-[10px] text-[rgba(150,180,255,0.7)]"
                    style={mono}
                  >
                    {member.initials}
                  </span>
                </div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-[rgba(200,215,240,0.9)] tracking-[0.05em] uppercase">
                    {t(`crew.${member.nameKey}`)}
                  </div>
                  <div
                    className="text-[10px] text-[rgba(150,170,210,0.4)] tracking-[0.1em] mt-0.5"
                    style={mono}
                  >
                    {member.role}
                  </div>
                </div>
                <span
                  className={`text-[8px] px-1.5 py-0.5 rounded-sm border tracking-[0.06em] ${badgeColors[member.badge]}`}
                  style={mono}
                >
                  {t(`badge.${member.badge}`)}
                </span>
              </div>
            ))}
          </div>

          {/* Radio freqs */}
          <div className={styles.dataBlock}>
            <div
              className={`${styles.dataBlockHeader} text-[10px] text-[rgba(150,170,210,0.4)] tracking-[0.15em] uppercase`}
              style={mono}
            >
              {t("radioTitle")}
            </div>
            {radioFreqs.map((freq) => (
              <div key={freq.key} className={styles.freqRow}>
                <span className="flex-1 text-[13px] text-[rgba(180,200,240,0.7)] tracking-[0.04em]">
                  {t(`radio.${freq.key}`)}
                </span>
                <div className={styles.freqBarWrap}>
                  <div
                    className={styles.freqBar}
                    style={{ width: `${freq.pct}%` }}
                  />
                </div>
                <span
                  className="text-[12px] text-[rgba(120,160,255,0.8)] tracking-[0.08em]"
                  style={mono}
                >
                  {freq.value}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
