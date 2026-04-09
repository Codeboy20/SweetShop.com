import { shopInfo } from '../data';

export default function FloatingWhatsApp() {
  return (
    <a
      href={`https://wa.me/${shopInfo.whatsapp}`}
      className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-[#22c55e] px-4 py-3 text-sm font-semibold text-white shadow-[0_16px_28px_rgba(34,197,94,0.34)] transition duration-300 hover:-translate-y-1 hover:scale-[1.02]"
      aria-label="Chat on WhatsApp"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/18 text-lg">✆</span>
      <span className="hidden sm:inline">WhatsApp Order</span>
    </a>
  );
}
