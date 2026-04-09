import FadeInSection from '../components/FadeInSection';
import PageHero from '../components/PageHero';
import SectionIntro from '../components/SectionIntro';
import HorizontalShowcase from '../components/HorizontalShowcase';
import { menuSections, peopleGallery, shopInfo } from '../data';

export default function MenuPage() {
  return (
    <div className="space-y-20 pb-8">
      <PageHero
        eyebrow="Our Menu"
        title="Meetha bhi, namkeen bhi, aur sab kuch fresh vibe mein"
        subtitle="Traditional mithai, dry fruit selection aur Gujarati namkeen ka smooth flowing menu."
        image={peopleGallery[2].image}
        imageVariant="wave"
        badge="Daily fresh batch, gifting se chai-time tak"
        actions={[{ label: "WhatsApp for Today's Menu", href: `https://wa.me/${shopInfo.whatsapp}` }]}
      />

      {menuSections.map((section, index) => (
        <FadeInSection
          key={section.title}
          className={`${index % 2 === 1 ? 'bg-[var(--color-blush)] py-18' : ''} px-4 md:px-6`}
        >
          <div className="mx-auto max-w-7xl">
            <SectionIntro
              eyebrow="Fresh Picks"
              title={section.title}
              text={section.description}
            />
            <HorizontalShowcase items={section.items} />
          </div>
        </FadeInSection>
      ))}
    </div>
  );
}
