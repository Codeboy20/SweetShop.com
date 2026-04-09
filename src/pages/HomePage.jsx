import PageHero from '../components/PageHero';
import DecorativeImage from '../components/DecorativeImage';
import FadeInSection from '../components/FadeInSection';
import SectionIntro from '../components/SectionIntro';
import HorizontalShowcase from '../components/HorizontalShowcase';
import { featuredSweets, festivalMoments, peopleGallery, shopInfo, testimonials } from '../data';

export default function HomePage({ onNavigate }) {
  return (
    <div className="space-y-20 pb-8">
      <PageHero
        eyebrow="Vadodara Ki Mithaas"
        title="Har Khushi me Meetha toh Banta Hai"
        subtitle="Fresh aur shuddh mithai, directly aapke liye. Ghar ki warmth, festive vibes aur local swaad ek hi jagah."
        image={peopleGallery[2].image}
        badge="Shuddh desi ghee se bana hua swaad, since 1998"
        imageVariant="petal"
        actions={[
          { label: 'Order Now', href: `https://wa.me/${shopInfo.whatsapp}` },
          { label: 'Visit Store', kind: 'secondary', onClick: () => onNavigate('/contact') },
        ]}
      />

      <FadeInSection className="px-4 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Featured Mithai"
            title="Fresh batch, soft finish, full dil se bana hua"
            text="Boxy catalogue nahi, bas ek smooth meetha rail jahan aapko dukaan ka actual charm feel ho."
          />
          <HorizontalShowcase items={featuredSweets} continuous />
        </div>
      </FadeInSection>

      <FadeInSection className="bg-[var(--color-blush)] px-4 py-18 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionIntro
            eyebrow="Festival Ready"
            title="Diwali ho, shaadi ho, ya ghar ki chhoti si party"
            text="Har occasion ke liye alag mithaas, elegant packaging aur local bharosa style service."
          />

          <div className="grid gap-5">
            {festivalMoments.map((moment, index) => (
              <div key={moment.title} className={`soft-panel grid gap-5 p-4 md:grid-cols-[220px_1fr] ${index === 1 ? 'md:translate-x-6' : ''}`}>
                <DecorativeImage
                  src={moment.image}
                  alt={moment.title}
                  mode="card"
                  variant={index % 2 === 0 ? 'wave' : 'leaf'}
                />
                <div className="self-center">
                  <p className="text-2xl font-semibold text-[var(--color-maroon)]">{moment.title}</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">{moment.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="px-4 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <DecorativeImage
            src={peopleGallery[1].image}
            alt="Fresh mithai platter"
            mode="feature"
            variant="tilt"
            natural
            wrapperClassName="lg:max-w-[500px] xl:max-w-[540px]"
          />
          <div>
            <p className="festive-pill">Made With Care</p>
            <h2 className="fancy-title mt-5 text-4xl font-bold text-[var(--color-maroon)] md:text-5xl">
              Taste jo ghar jaisa lage
            </h2>
            <p className="mt-5 text-base leading-8 text-[var(--color-muted)] md:text-lg">
              Har tray aur har box mein clean ingredients, controlled sweetness aur wohi local attention milta hai jo repeat customers ko wapas kheench laata hai.
            </p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="soft-panel p-5">
                <p className="text-3xl font-bold text-[var(--color-maroon)]">100%</p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">Fresh daily batches</p>
              </div>
              <div className="soft-panel p-5">
                <p className="text-3xl font-bold text-[var(--color-maroon)]">Local</p>
                <p className="mt-2 text-sm text-[var(--color-muted)]">Vadodara families ka trusted pick</p>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="px-4 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Customers Bol Rahe Hain"
            title="Sweet reviews, bina overacting ke"
            text="Hinglish style feedback jo dukaan ki real energy ko capture karta hai."
            align="center"
          />
          <HorizontalShowcase items={testimonials} mode="quote" />
        </div>
      </FadeInSection>

      <FadeInSection className="px-4 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-[40px] bg-[var(--color-maroon)] px-6 py-10 text-[var(--color-cream)] md:px-10 md:py-14">
            <div className="absolute -right-8 top-0 h-40 w-40 rounded-full bg-[rgba(244,180,67,0.22)] blur-3xl" />
            <div className="absolute bottom-0 left-0 h-36 w-36 rounded-full bg-[rgba(255,244,214,0.15)] blur-3xl" />
            <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.34em] text-[var(--color-saffron)]">Quick Order</p>
                <h3 className="mt-3 text-3xl font-bold md:text-4xl">Aaj ka meetha plan ready hai?</h3>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[rgba(255,244,214,0.84)] md:text-base">
                  WhatsApp par ping karo, quantity share karo aur mithaas ghar ya event tak pahunch jayegi.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <a href={`https://wa.me/${shopInfo.whatsapp}`} className="cta-button">
                  Order Now
                </a>
                <button type="button" onClick={() => onNavigate('/special-orders')} className="secondary-button border-white/20 text-white hover:bg-white/10">
                  Festival Orders
                </button>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}
