import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FaqItem = {
  q: string;
  a: string;
};

export function FaqSection({
  eyebrow = "Frequently Asked Questions",
  title = "Quick answers for pilgrims & travellers.",
  items,
}: {
  eyebrow?: string;
  title?: string;
  items: FaqItem[];
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-20 md:py-28 bg-ivory border-t border-ink/8">
      <div className="max-w-4xl mx-auto px-5 md:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow text-gold-deep">{eyebrow}</span>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl text-ink leading-[1.08] text-balance">
            {title}
          </h2>
        </div>

        <div className="mt-12 divide-y divide-ink/10 border-y border-ink/10">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-start justify-between gap-4 text-left group"
                >
                  <h3 className="font-serif text-lg md:text-xl text-ink group-hover:text-maroon transition-colors leading-snug">
                    {item.q}
                  </h3>
                  <ChevronDown
                    className={`size-5 text-saffron shrink-0 mt-1 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3.5 text-sm md:text-[15px] text-ink/70 leading-relaxed pr-8">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
