import Image from 'next/image';
import type { Gym } from '@/types/gym';
import { Container } from '@/components/ui/Section';
import styles from './GymHero.module.css';
import { GymName } from '@/components/ui/GymName';
import { JaWrap } from '@/components/ui/JaWrap';

/** Seconds each slide stays fully visible — keep in sync with the keyframe windows in GymHero.module.css. */
const SLIDE_SECONDS = 5;

/** Hero: crossfading photo slideshow + overlaid store name (H1) + catch copy / station / target notes below. */
export function GymHero({ gym }: { gym: Gym }) {
  const slides = gym.heroPhotos?.length ? gym.heroPhotos : [gym.heroImage];
  return (
    <div className={styles.hero}>
      <Container>
        <div className={styles.imageWrapper}>
          {/* static base layer = lead photo, so the photo band is never empty mid-crossfade */}
          <Image
            src={slides[0].url}
            width={slides[0].width}
            height={slides[0].height}
            alt={slides[0].alt}
            priority
            sizes="(max-width: 840px) 100vw, 800px"
            className={styles.slideBase}
          />
          {/* The crossfade layers are above the fold, so lazy-loading would not defer
              them. None is visible for at least SLIDE_SECONDS, so they load at low
              priority and let the LCP base layer win the connection — on mobile data
              that is one hero image blocking paint instead of six. */}
          {slides.length > 1 &&
            slides.map((photo, i) => (
              <Image
                key={photo.url}
                src={photo.url}
                width={photo.width}
                height={photo.height}
                alt=""
                aria-hidden="true"
                sizes="(max-width: 840px) 100vw, 800px"
                fetchPriority="low"
                className={styles.slide}
                style={{
                  animationDelay: `${i * SLIDE_SECONDS}s`,
                  animationDuration: `${slides.length * SLIDE_SECONDS}s`,
                }}
              />
            ))}
          <div className={styles.overlay} aria-hidden="true" />
          {/* Award badge (client requests #1 / #8) — the slot stays, but it renders only once
              the client supplies a badge image (client 2026-11: 後から設置できる形で空欄). */}
          {gym.awardBadge && (
            <Image
              src={gym.awardBadge.url}
              width={gym.awardBadge.width}
              height={gym.awardBadge.height}
              alt={gym.awardBadge.alt}
              sizes="(max-width: 640px) 120px, 180px"
              loading="eager"
              className={styles.award}
              data-nq-fix="1 8"
            />
          )}
          <div className={styles.titleWrapper}>
            <p className={styles.brandLabel}><JaWrap>{gym.brandLabel}</JaWrap></p>
            <h1 className={styles.title}>
              {/* H1 は縦並びの flex なので、店名を1つの要素にまとめて文章として折り返させる */}
              <span>
                <GymName name={gym.name} />
              </span>
            </h1>
            {/* 地域名は見出しの外に置く（h1 は公式ページと同じく店名のみ） */}
            <p className={styles.subtitle}>{gym.area}</p>
          </div>
        </div>
        <div className={styles.description}>
          <h2 className={styles.catchCopy}>
            <JaWrap>{gym.catchCopy}</JaWrap>
          </h2>
          <ul className={styles.badges}>
            {gym.nearestLabel && <li className={styles.badge}><JaWrap>{gym.nearestLabel}</JaWrap></li>}
            {gym.targetNote && <li className={styles.badge}><JaWrap>{gym.targetNote}</JaWrap></li>}
            {/* 男女可は別の四角枠で表示（client 2026-12） */}
            {gym.studioType && <li className={styles.badge}><JaWrap>{gym.studioType}</JaWrap></li>}
          </ul>
        </div>
      </Container>
    </div>
  );
}
