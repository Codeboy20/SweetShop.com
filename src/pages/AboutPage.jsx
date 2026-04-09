import FadeInSection from '../components/FadeInSection';
import DecorativeImage from '../components/DecorativeImage';
import PageHero from '../components/PageHero';
import SectionIntro from '../components/SectionIntro';
import { peopleGallery, shopInfo, storyMoments, values } from '../data';

export default function AboutPage({ onNavigate }) {
  return (
    <div className="space-y-20 pb-8">
      <PageHero
        eyebrow="About Us"
        title="Since 1998, Vadodara ka trusted mithaiwala"
        subtitle="Family-run dukaan jahan quality, safai aur pure swaad pe kabhi compromise nahi hota."
        image={peopleGallery[0].image}
        imageVariant="leaf"
        badge="Har generation ka favourite, local pyaar ke saath"
        actions={[
          { label: 'Visit Store', kind: 'secondary', onClick: () => onNavigate('/contact') },
          { label: 'Order on WhatsApp', href: `https://wa.me/${shopInfo.whatsapp}` },
        ]}
      />

      <FadeInSection className="px-4 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.92fr] lg:items-center">
          <div>
            <SectionIntro
              eyebrow="Hamari Kahani"
              title="Dukaan se zyada, ek local rishta"
              text="Mithaas Mahal ki journey simple thi: achhi mithai banao, imaandari se banao, aur har customer ko apna samajh ke serve karo."
            />
            <p className="mt-6 text-base leading-8 text-[var(--color-muted)]">
              Hamare regular customers sirf taste ke liye nahi, consistency ke liye wapas aate hain. Same warmth, same trusted recipes aur festive season mein extra excitement.
            </p>
          </div>
          <DecorativeImage
            src={peopleGallery[1].image}
            alt="Traditional mithai platter"
            mode="feature"
            variant="wave"
            natural
          />
        </div>
      </FadeInSection>

      <FadeInSection className="bg-[var(--color-blush)] px-4 py-18 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Why People Trust Us"
            title="Quality aur purity pe clear focus"
            text="Simple formula: fresh raw material, attentive craftsmanship aur overly flashy nahi, seedha solid kaam."
            align="center"
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <div key={value.title} className="soft-panel p-6">
                <p className="text-2xl font-semibold text-[var(--color-maroon)]">{value.title}</p>
                <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">{value.text}</p>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="px-4 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Legacy"
            title="Thoda nostalgia, thoda naya zamana"
            text="Hamare safar ke kuch moments jo shop ko aaj ki identity tak laaye."
          />
          <div className="mt-10 grid gap-5">
            {storyMoments.map((moment, index) => (
              <div key={moment.year} className={`soft-panel grid gap-5 p-6 md:grid-cols-[110px_1fr] ${index === 1 ? 'md:translate-x-8' : ''}`}>
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[var(--color-saffron)] text-2xl font-bold text-[var(--color-maroon)]">
                  {moment.year}
                </div>
                <div>
                  <p className="text-2xl font-semibold text-[var(--color-maroon)]">{moment.title}</p>
                  <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">{moment.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </FadeInSection>
    </div>
  );
}
