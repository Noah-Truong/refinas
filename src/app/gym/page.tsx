import type { Metadata } from "next";
import Link from "next/link";
import { getAllGyms } from "@/data/getGym";
import { SiteHeader } from "@/components/gym/SiteHeader";
import { SiteFooter } from "@/components/gym/SiteFooter";
import { GymName } from "@/components/ui/GymName";
import { JaWrap } from "@/components/ui/JaWrap";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "店舗一覧",
  description:
    "キックボクシングジム Refinas（リフィナス）の店舗一覧。北海道から沖縄まで全国37店舗。初心者・女性歓迎、体験レッスンは0円です。",
  alternates: { canonical: "/gym/" },
};

export default async function GymListPage() {
  const gyms = await getAllGyms();
  // gyms are already in the official north → south order; keep first-seen order for groups
  const regions = [...new Set(gyms.map((g) => g.region ?? g.area))];

  return (
    <>
      <SiteHeader
        ctaLabel={<JaWrap>無料体験を予約する</JaWrap>}
        ctaShortLabel={<JaWrap>無料体験予約</JaWrap>}
      />
      <main id="main" tabIndex={-1} className={styles.main}>
        <header className={styles.header}>
          <p className={styles.kicker}>GYM LIST</p>
          <h1 className={styles.title}>店舗一覧</h1>
          <p className={styles.note}>全国{gyms.length}店舗</p>
        </header>
        {regions.map((region) => (
          <section key={region} className={styles.areaBlock}>
            <h2 className={styles.areaTitle}>{region}</h2>
            <ul className={styles.list}>
              {gyms
                .filter((g) => (g.region ?? g.area) === region)
                .map((gym) => (
                  <li key={gym.slug}>
                    <Link href={`/gym/${gym.slug}/`} className={styles.card}>
                      <span className={styles.cardName}>
                        <GymName name={gym.name} />
                      </span>
                      <span className={styles.cardMeta}>
                        {gym.area}
                        {gym.nearestLabel ? `｜${gym.nearestLabel}` : ""}
                      </span>
                      <span className={styles.cardArrow} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
            </ul>
          </section>
        ))}
      </main>
      <SiteFooter />
    </>
  );
}
