import FadeInSection from '../components/FadeInSection';
import PageHero from '../components/PageHero';
import SectionIntro from '../components/SectionIntro';
import { peopleGallery, shopInfo } from '../data';

export default function ContactPage() {
  return (
    <div className="space-y-20 pb-8">
      <PageHero
        eyebrow="Contact Us"
        title="Vadodara mein ho? Toh dukaan pe milte hain"
        subtitle="Walk-in, call, WhatsApp ya simple inquiry form. Jo easy lage wohi route le lo."
        image={peopleGallery[0].image}
        imageVariant="wave"
        badge="Google Maps embed ke liye placeholder section included"
        actions={[
          { label: 'WhatsApp Us', href: `https://wa.me/${shopInfo.whatsapp}` },
          { label: 'Call Now', kind: 'secondary', onClick: () => window.location.href = `tel:${shopInfo.phone.replace(/\s+/g, '')}` },
        ]}
      />

      <FadeInSection className="px-4 md:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="soft-panel p-6">
            <SectionIntro
              eyebrow="Shop Details"
              title="Seedha connect karo"
              text="Address, timing aur fast contact options ek hi jagah."
            />
            <div className="mt-6 space-y-4 text-sm leading-7 text-[var(--color-muted)]">
              <p><span className="font-semibold text-[var(--color-maroon)]">Address:</span> {shopInfo.address}</p>
              <p><span className="font-semibold text-[var(--color-maroon)]">Phone:</span> {shopInfo.phone}</p>
              <p><span className="font-semibold text-[var(--color-maroon)]">Email:</span> {shopInfo.email}</p>
              <p><span className="font-semibold text-[var(--color-maroon)]">Open:</span> {shopInfo.timings}</p>
            </div>
            <div className="mt-6 flex flex-wrap gap-4">
              <a href={`https://wa.me/${shopInfo.whatsapp}`} className="cta-button">WhatsApp</a>
              <a href={`tel:${shopInfo.phone.replace(/\s+/g, '')}`} className="secondary-button">Call Store</a>
            </div>
          </div>

          <div className="soft-panel p-4">
            <div className="map-placeholder flex h-full min-h-[360px] flex-col justify-end rounded-[32px] p-6">
              <div className="rounded-[24px] bg-white/72 p-5 backdrop-blur">
                <p className="text-sm uppercase tracking-[0.24em] text-[var(--color-saffron-deep)]">Map Placeholder</p>
                <p className="mt-3 text-2xl font-semibold text-[var(--color-maroon)]">Google Maps embed yahan add ho sakta hai</p>
                <p className="mt-3 text-sm leading-7 text-[var(--color-muted)]">
                  Abhi ke liye address-led visual placeholder rakha hai, taaki design complete lage aur actual map later plug ho sake.
                </p>
              </div>
            </div>
          </div>
        </div>
      </FadeInSection>

      <FadeInSection className="bg-[var(--color-blush)] px-4 py-18 md:px-6">
        <div className="mx-auto max-w-7xl">
          <SectionIntro
            eyebrow="Inquiry Form"
            title="Quick inquiry, seedha aur simple"
            text="Clean UI wala contact form, taaki mobile pe bhi neat lage aur enquiry flow easy feel ho."
          />
          <form className="mt-10 grid gap-5 md:grid-cols-2" onSubmit={(event) => event.preventDefault()}>
            <input className="form-field" placeholder="Aapka naam" />
            <input className="form-field" placeholder="Phone number" />
            <input className="form-field md:col-span-2" placeholder="Occasion / Order type" />
            <textarea className="form-field min-h-[160px] md:col-span-2" placeholder="Kya chahiye? Mithai, quantity, date, kuch bhi share karo..." />
            <div className="md:col-span-2">
              <button type="submit" className="cta-button">Send Inquiry</button>
            </div>
          </form>
        </div>
      </FadeInSection>
    </div>
  );
}
