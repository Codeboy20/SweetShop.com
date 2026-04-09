import FadeInSection from '../components/FadeInSection';
import DecorativeImage from '../components/DecorativeImage';
import PageHero from '../components/PageHero';
import SectionIntro from '../components/SectionIntro';
import { orderTypes, peopleGallery, processSteps, shopInfo } from '../data';

export default function SpecialOrdersPage() {
  return (
    <div className="space-y-20 pb-8">
      <PageHero
        eyebrow="Special Orders"
        title="Wedding sweets, bulk orders aur festive packs"
        subtitle="Large quantity ka stress hum sambhal lenge. Aap bas occasion enjoy karo."
        image={peopleGallery[0].image}
        imageVariant="tilt"
        badge="Customized trays, gift boxes aur local pickup/delivery support"
        actions={[
          { label: 'Bulk Order Inquiry', href: `https://wa.me/${shopInfo.whatsapp}` },
          { label: 'Call Store', kind: 'secondary', onClick: () => window.location.href = `tel:${shopInfo.phone.replace(/\s+/g, '')}` },
        ]}
      />

      <FadeInSection className="px-4 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Order Types"
            title="Jo event ho, uske mood ka meetha ready"
            text="Heavy card layout ke bina, bas warm sections jahan har use case clearly dikhe."
          />
          <div className="mt-10 grid gap-6">
            {orderTypes.map((type, index) => (
              <div key={type.title} className={`soft-panel grid gap-5 p-4 md:grid-cols-[260px_1fr] ${index === 1 ? 'md:translate-x-8' : ''}`}>
                <DecorativeImage
                  src={type.image}
                  alt={type.title}
                  mode="card"
                  variant={index % 2 === 0 ? 'tilt' : 'petal'}
                />
                <div className="self-center">
                  <p className="text-3xl font-semibold text-[var(--color-maroon)]">{type.title}</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">{type.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="bg-[var(--color-blush)] px-4 py-18 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Process"
            title="Bulk order ka kaam simple rakha hai"
            text="Fast inquiry flow jo Indian shop owners aur local customers dono ko familiar lage."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {processSteps.map((step, index) => (
              <div key={step} className="soft-panel p-6">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[var(--color-saffron)] text-xl font-bold text-[var(--color-maroon)]">
                  {index + 1}
                </div>
                <p className="mt-5 text-sm leading-7 text-[var(--color-muted)]">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="px-4 md:px-6">
        <div className="mx-auto max-w-7xl rounded-[40px] bg-[var(--color-maroon)] px-6 py-10 text-[var(--color-cream)] md:px-10 md:py-14">
          <p className="text-sm uppercase tracking-[0.3em] text-[var(--color-saffron)]">Let’s Plan It</p>
          <h2 className="mt-4 text-4xl font-bold">Bulk Order Inquiry</h2>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[rgba(255,244,214,0.82)]">
            Approx quantity, event date aur preferred sweets share karo. Hum quick reply ke saath options bhej denge.
          </p>
          <div className="mt-8">
            <a href={`https://wa.me/${shopInfo.whatsapp}`} className="cta-button">
              Bulk Order Inquiry
            </a>
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}
