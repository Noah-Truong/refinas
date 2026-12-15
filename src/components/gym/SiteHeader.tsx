'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import type { Gym } from '@/types/gym';
import styles from './SiteHeader.module.css';
import { GymName } from '@/components/ui/GymName';

/** Site-wide nav — same links as the refinas.jp header (client 2026-12: 「Headerこれにする」). */
const OFFICIAL = 'https://refinas.jp';
const siteNav = [
  { label: 'リフィナスについて', href: `${OFFICIAL}/about/` },
  { label: 'メニュー/料金紹介', href: `${OFFICIAL}/menu/` },
  { label: 'トレーナー紹介', href: `${OFFICIAL}/trainer/` },
  { label: 'ブログ', href: `${OFFICIAL}/blog/` },
  { label: 'コラム', href: `${OFFICIAL}/column/` },
  { label: '店舗一覧', href: '/gym/' },
  { label: '採用サイト', href: `${OFFICIAL}/recruit/` },
] as const;

/** Store-less pages (/gym/) book through the brand reservation page, like the refinas.jp header. */
const BRAND_RESERVE_URL = 'https://refinas.net/reservation_system/index.php?_src=hptop';

const SNS = {
  facebook: 'https://www.facebook.com/refinas2017/',
  instagram: 'https://www.instagram.com/refinas_kickboxing_studio/',
};

/** In-page anchors for this store (SP drawer). */
const storeNav = [
  { label: 'アクセス', href: '#access' },
  { label: '料金', href: '#price' },
  { label: '体験の流れ', href: '#flow' },
  { label: 'トレーナー紹介', href: '#staff' },
  { label: 'プログラム', href: '#program' },
  { label: 'スケジュール', href: '#schedule' },
  { label: 'よくあるご質問', href: '#faq' },
] as const;

function SnsIcon({ kind }: { kind: 'facebook' | 'instagram' }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {kind === 'facebook' ? (
        <path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.5A.5.5 0 0 1 14 8z" />
      ) : (
        <>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
        </>
      )}
    </svg>
  );
}

/** Sticky site header: logo + refinas.jp site nav + SNS + trial CTA, SP drawer and bottom quick-nav. */
export function SiteHeader({
  gym,
  ctaLabel = gym?.primaryCtaLabel ?? '無料体験を予約する',
  ctaShortLabel = '無料体験予約',
}: {
  /** omitted on store-less pages (the /gym/ list): no store anchors, brand reservation link */
  gym?: Gym;
  /** ドロワー内ボタンの文言。サーバー側で <JaWrap> 済みのものを受け取り、「予 / 約する」のような語中改行を防ぐ
   *  （このファイルはクライアント部品なので、改行位置の辞書をここで読み込むとブラウザに送る JS が増えるため） */
  ctaLabel?: ReactNode;
  /** ヘッダー右上と画面下部バーの短い文言（同上） */
  ctaShortLabel?: ReactNode;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const hamburgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  // Escape closes whichever disclosure is open. Closing the drawer hands focus back to
  // the hamburger, otherwise focus would be stranded on a now-hidden element.
  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setMenuOpen(false);
      hamburgerRef.current?.focus();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const anchors = gym ? storeNav.filter((item) => item.href !== '#staff' || gym.trainers.length > 0) : [];
  const ctaUrl = gym?.primaryCtaUrl ?? BRAND_RESERVE_URL;

  return (
    <>
      <header className={styles.header} data-scrolled={scrolled || undefined}>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo} aria-label="Refinas トップ">
            {/* brand logo (glove mark + logotype) — same artwork family as src/app/icon.png */}
            {/* Intrinsic size matches the 44px-tall render (.logoImage), not the source
                artwork's 545x160 — same 3.41 aspect, ~4x fewer pixels on the critical path. */}
            <Image
              src="/logo/refinas-logo.png"
              width={150}
              height={44}
              alt="Refinas fitness studio"
              priority
              className={styles.logoImage}
            />
          </Link>

          <nav className={styles.navArea} aria-label="サイトメニュー">
            <ul className={styles.siteNav}>
              {siteNav.map((item) => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
            <ul className={styles.sns}>
              <li>
                <a href={SNS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Refinas 公式Facebook">
                  <SnsIcon kind="facebook" />
                </a>
              </li>
              <li>
                <a href={SNS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Refinas 公式Instagram">
                  <SnsIcon kind="instagram" />
                </a>
              </li>
            </ul>
          </nav>

          <a href={ctaUrl} className={styles.headerCta}>
            初回無料体験
            <br />
            今すぐ予約する
          </a>

          <button
            ref={hamburgerRef}
            type="button"
            className={styles.hamburger}
            aria-expanded={menuOpen}
            aria-controls="sp-drawer"
            aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* SP drawer */}
      <nav
        id="sp-drawer"
        className={styles.drawer}
        data-open={menuOpen || undefined}
        aria-label="メニュー"
        aria-hidden={!menuOpen}
      >
        <div className={styles.drawerCtas}>
          <Link href={ctaUrl} className={styles.drawerTrial} onClick={() => setMenuOpen(false)}>
            {ctaLabel}
          </Link>
        </div>
        {gym && (
          <ul className={styles.drawerList}>
            <li className={styles.drawerStoreName}>
              <GymName name={gym.name} />
            </li>
            {anchors.map((item) => (
              <li key={item.href}>
                <Link href={item.href} onClick={() => setMenuOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <ul className={styles.drawerList}>
          <li className={styles.drawerStoreName}>Refinas</li>
          {siteNav.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className={styles.drawerSns}>
          <li>
            <a href={SNS.facebook} target="_blank" rel="noopener noreferrer" aria-label="Refinas 公式Facebook">
              <SnsIcon kind="facebook" />
            </a>
          </li>
          <li>
            <a href={SNS.instagram} target="_blank" rel="noopener noreferrer" aria-label="Refinas 公式Instagram">
              <SnsIcon kind="instagram" />
            </a>
          </li>
        </ul>
      </nav>
      {menuOpen && <button type="button" className={styles.backdrop} aria-label="メニューを閉じる" onClick={() => setMenuOpen(false)} />}

      {/* SP fixed bottom quick-nav (LAVA's bottom-menu) */}
      <nav className={styles.bottomBar} aria-label="クイックナビ">
        {gym && (
          <>
            <Link href="#access">アクセス</Link>
            <Link href="#price">料金</Link>
          </>
        )}
        <Link href={ctaUrl} className={styles.bottomBarCta}>
          {ctaShortLabel}
        </Link>
      </nav>
    </>
  );
}
