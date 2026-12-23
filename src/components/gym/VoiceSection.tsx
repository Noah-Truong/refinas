import Image from 'next/image';
import type { Gym } from '@/types/gym';
import { SectionTitle } from '@/components/ui/SectionTitle';
import { Button } from '@/components/ui/Button';
import styles from './VoiceSection.module.css';
import { JaWrap } from '@/components/ui/JaWrap';

/** Member voices: 2-col testimonial cards + disclaimers + trial CTA. */
export function VoiceSection({ gym }: { gym: Gym }) {
  // Checklist ⑪: publish consent is required — unconsented voices never render
  const voices = gym.voices?.filter((voice) => voice.consentConfirmed) ?? [];
  const posts = gym.voiceInstagram ?? [];
  if (!voices.length && !posts.length) return null;
  if (!voices.length) return <InstagramVoices gym={gym} posts={posts} />;
  return (
    <>
      <SectionTitle kicker="VOICE" title="Refinas会員様の声" />
      <ul className={styles.list}>
        {voices.map((voice, i) => (
          <li key={voice.label + i} className={styles.card}>
            <div className={styles.cardHeader}>
              <Image
                src={`/dummy/voice-0${(i % 2) + 1}.svg`}
                width={200}
                height={200}
                alt=""
                className={styles.avatar}
              />
              <span className={styles.labelChip}>
                <span><JaWrap>{voice.label}</JaWrap></span>
              </span>
            </div>
            <p className={styles.comment}>
              <JaWrap>{voice.comment}</JaWrap>
            </p>
            {voice.tags && voice.tags.length > 0 && (
              <ul className={styles.tags}>
                {voice.tags.map((tag) => (
                  <li key={tag} className={styles.tag}>
                    <span><JaWrap>＃{tag}</JaWrap></span>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
      <ul className={styles.notes}>
        <li className={styles.note}><JaWrap>会員様個人の感想であり、効果・効能を保証するものではありません。</JaWrap></li>
        <li className={styles.note}><JaWrap>Refinas会員様アンケート（2026年実施）より抜粋しています。</JaWrap></li>
      </ul>
      <div className={styles.ctaWrapper}>
        <Button href={gym.primaryCtaUrl} size="lg" catchText="まずは気軽に無料体験から">
          {gym.primaryCtaLabel}
        </Button>
      </div>
    </>
  );
}

/**
 * Member voices from the official Instagram, shown as the post photo + the member's comment
 * (client 2026-12-23: 埋め込みではなく画像そのものを表示). Each card links to its post.
 */
function InstagramVoices({ gym, posts }: { gym: Gym; posts: NonNullable<Gym['voiceInstagram']> }) {
  return (
    <>
      <SectionTitle kicker="VOICE" title="Refinas会員様の声" />
      <ul className={styles.igList}>
        {posts.map((post) => (
          <li key={post.url} className={styles.igCard}>
            <a href={post.url} target="_blank" rel="noopener noreferrer" className={styles.igPhotoLink}>
              <Image
                src={post.image.url}
                width={post.image.width}
                height={post.image.height}
                alt={post.image.alt}
                sizes="(max-width: 900px) 80vw, 260px"
                className={styles.igPhoto}
              />
            </a>
            <p className={styles.igQuote}>
              <JaWrap>{`「${post.quote}」`}</JaWrap>
            </p>
            <p className={styles.igMeta}>
              <span className={styles.igLabel}>
                <JaWrap>{post.label}</JaWrap>
              </span>
              <a href={post.url} target="_blank" rel="noopener noreferrer" className={styles.igLink}>
                Instagramで見る
              </a>
            </p>
          </li>
        ))}
      </ul>
      <ul className={styles.notes}>
        <li className={styles.note}><JaWrap>Refinas公式Instagramに掲載した会員様の声です。</JaWrap></li>
        <li className={styles.note}><JaWrap>会員様個人の感想であり、効果・効能を保証するものではありません。</JaWrap></li>
      </ul>
      <div className={styles.ctaWrapper}>
        <Button href={gym.primaryCtaUrl} size="lg" catchText="まずは気軽に無料体験から">
          {gym.primaryCtaLabel}
        </Button>
      </div>
    </>
  );
}
