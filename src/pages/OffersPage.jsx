import FadeInSection from '../components/FadeInSection';
import PageHero from '../components/PageHero';
import SectionIntro from '../components/SectionIntro';
import HorizontalShowcase from '../components/HorizontalShowcase';
import { comboPacks, festivalCalendar, offers, peopleGallery, shopInfo } from '../data';

const offerCards = offers.map((offer) => ({
  title: offer.title,
  text: offer.text,
  image: peopleGallery[2].image,
}));

export default function OffersPage() {
  return (
    <div className="space-y-20 pb-8">
      <PageHero
        eyebrow="Festive Offers"
        title="Seasonal offers jo gifting ko easy aur pretty dono banaye"
        subtitle="Gift boxes, festive combos aur local-style sweet deals jo clean design ke saath shine karein."
        image={peopleGallery[2].image}
        imageVariant="petal"
        badge="Festive but clean, bilkul dukaan ki modern online version"
        actions={[{ label: 'Ask for Current Offers', href: `https://wa.me/${shopInfo.whatsapp}` }]}
      />

      <FadeInSection className="px-4 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Seasonal Highlights"
            title="Offer rail jo scroll karte hi festive feel de"
            text="Perfect for business owners who want the site to look promotional without turning noisy."
          />
          <HorizontalShowcase items={offerCards} />
        </div>
      </FadeInSection>

      <FadeInSection className="bg-[var(--color-blush)] px-4 py-18 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Gift Boxes"
            title="Combo packs jo seedha gifting shortlist mein chale jaaye"
            text="Simple descriptions, clean sections aur warm festive presentation."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {comboPacks.map((combo) => (
              <div key={combo.name} className="soft-panel p-6">
                <p className="text-2xl font-semibold text-[var(--color-maroon)]">{combo.name}</p>
                <p className="mt-3 text-sm font-medium text-[var(--color-saffron-deep)]">{combo.items}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">{combo.vibe}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="px-4 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Festive Calendar"
            title="Har season ke liye ek meetha excuse"
            text="Offer page ko lively rakhne ke liye small festival rhythm bhi add kiya gaya hai."
          />
          <div className="mt-10 grid gap-5">
            {festivalCalendar.map((item, index) => (
              <div key={item.festival} className={`soft-panel flex flex-col gap-3 p-6 md:flex-row md:items-center md:justify-between ${index % 2 === 1 ? 'md:translate-x-6' : ''}`}>
                <p className="text-2xl font-semibold text-[var(--color-maroon)]">{item.festival}</p>
                <p className="max-w-2xl text-sm leading-7 text-[var(--color-muted)]">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}
