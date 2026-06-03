import { Phone, MessageCircle } from "lucide-react";
import { SITE } from "@/data/site";

export function FloatingContact() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col gap-2">
      <a
        href={SITE.whatsappHref()}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp"
        className="size-12 rounded-full bg-[#25D366] text-white grid place-items-center shadow-lg shadow-ink/20 hover:scale-105 transition-transform"
      >
        <MessageCircle className="size-5" />
      </a>
      <a
        href={SITE.phoneHref}
        aria-label="Call"
        className="size-12 rounded-full bg-maroon text-ivory grid place-items-center shadow-lg shadow-ink/20 hover:scale-105 transition-transform lg:hidden"
      >
        <Phone className="size-5" />
      </a>
    </div>
  );
}