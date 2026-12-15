import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllGyms, getGym } from '@/data/getGym';
import { gymJsonLd } from '@/lib/jsonld';
import { Section } from '@/components/ui/Section';
import { SiteHeader } from '@/components/gym/SiteHeader';
import { JaWrap } from '@/components/ui/JaWrap';
import { GymHero } from '@/components/gym/GymHero';
import { TrialCta } from '@/components/gym/TrialCta';
import { CampaignBanner } from '@/components/gym/CampaignBanner';
import { AccessNap } from '@/components/gym/AccessNap';
import { PriceTable } from '@/components/gym/PriceTable';
import { NearbyGyms } from '@/components/gym/NearbyGyms';
import { TrialFlow } from '@/components/gym/TrialFlow';
import { StaffSection } from '@/components/gym/StaffSection';
import { VoiceSection } from '@/components/gym/VoiceSection';
import { ProgramSlider } from '@/components/gym/ProgramSlider';
import { ScheduleLink } from '@/components/gym/ScheduleLink';
import { FaqAccordion } from '@/components/gym/FaqAccordion';
import { TopicList } from '@/components/gym/TopicList';
import { ColumnList } from '@/components/gym/ColumnList';
import { BrandConcept } from '@/components/gym/BrandConcept';
import { SiteFooter } from '@/components/gym/SiteFooter';

type Params = { slug: string };

// The store list is fully known at build time, so every page is prerendered and any
// other slug is a 404 — no on-demand render, no function invocation for junk URLs.
// When the CMS lands, swap this to a revalidate window rather than dropping it.
export const dynamicParams = false;

export async function generateStaticParams(): Promise<Params[]> {
  const gyms = await getAllGyms();
  return gyms.map((gym) => ({ slug: gym.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const gym = await getGym(slug);
  if (!gym) return {};
  // The <title> is kept identical to the live refinas.jp page (store name, e.g.
  // "キックボクシング渋谷 Refinas") because the URLs are inherited for SEO — the layout's
  // brand suffix would only repeat "Refinas", so it is bypassed with { absolute }.
  const title = gym.seo?.title ?? gym.name;
  const metaTitle: Metadata['title'] = { absolute: title };
  const url = `/gym/${gym.slug}/`;
  const description =
    gym.seo?.description ??
    `${gym.name}（${gym.area}）の料金・アクセス・トレーナー情報。${gym.catchCopy}`;
  return {
    title: metaTitle,
    description,
    openGraph: {
      title,
      description,
      url,
      type: 'website',
      locale: 'ja_JP',
      siteName: 'キックボクシングジム Refinas',
      images: [gym.seo?.ogImage ?? { url: `/og/${gym.slug}.jpg`, width: 1200, height: 630, alt: gym.name }],
    },
    twitter: { card: 'summary_large_image' },
    alternates: { canonical: url },
  };
}

export default async function GymPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const gym = await getGym(slug);
  if (!gym) notFound();
  const hasVoices =
    (gym.voices ?? []).some((v) => v.consentConfirmed) || (gym.voiceInstagram?.length ?? 0) > 0;
  const showNews = gym.showNews !== false && (gym.news?.length ?? 0) > 0;

  return (
    <>
      <script
        type="application/ld+json"
        // Escape "<" so CMS-sourced strings can never break out of the script tag (</script> injection).
        dangerouslySetInnerHTML={{ __html: JSON.stringify(gymJsonLd(gym)).replace(/</g, '\\u003c') }}
      />
      <SiteHeader
        gym={gym}
        ctaLabel={<JaWrap>{gym.primaryCtaLabel}</JaWrap>}
        ctaShortLabel={<JaWrap>無料体験予約</JaWrap>}
      />
      <main id="main" tabIndex={-1}>
        {/* 16-block structure — order fixed per the reference IA (spec §5).
            Fix Point 7/22 Task 3-A + Task 4: every band is white with right-angle
            edges — the blue/panel/tint alternation and corner cuts are retired. */}
        <GymHero gym={gym} />
        {/* id="reserve" — in-page trial block; the CTAs themselves go to the store's reservation calendar */}
        <Section id="reserve">
          <TrialCta gym={gym} />
        </Section>
        <Section data-nq-fix="3">
          <CampaignBanner gym={gym} />
        </Section>
        <Section>
          <AccessNap gym={gym} />
        </Section>
        <Section>
          <PriceTable gym={gym} />
        </Section>
        {(gym.nearbyGyms?.length ?? 0) > 0 && (
          <Section>
            <NearbyGyms gym={gym} />
          </Section>
        )}
        <Section>
          <TrialFlow gym={gym} />
        </Section>
        {/* Empty blocks are skipped whole so no blank band is left behind
            (広島はトレーナー未掲載、会員様の声は全店未掲載、お知らせはOFF). */}
        {gym.trainers.length > 0 && (
          <Section>
            <StaffSection gym={gym} />
          </Section>
        )}
        {hasVoices && (
          <Section>
            <VoiceSection gym={gym} />
          </Section>
        )}
        <Section>
          <ProgramSlider gym={gym} />
        </Section>
        <Section>
          <ScheduleLink gym={gym} />
        </Section>
        <Section>
          <FaqAccordion gym={gym} />
        </Section>
        {showNews && (
          <Section>
            <TopicList gym={gym} />
          </Section>
        )}
        <Section>
          <ColumnList gym={gym} />
        </Section>
        <Section>
          <BrandConcept gym={gym} />
        </Section>
      </main>
      <SiteFooter gym={gym} />
    </>
  );
}
