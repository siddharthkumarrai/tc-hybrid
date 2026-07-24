import { services } from "@/data/services";
import { Reveal, RevealStagger, RevealItem } from "@/components/ui/reveal";

export function Services() {
  return (
    <section className="border-t border-border px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <p className="text-sm tracking-widest uppercase text-muted">
            What We Do
          </p>
        </Reveal>
        <RevealStagger className="mt-12 grid grid-cols-1 gap-px border border-border bg-border sm:grid-cols-2">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <RevealItem
                key={service.id}
                className="scroll-mt-24 bg-background p-8 sm:p-10"
                id={service.id}
              >
                <Icon
                  className="h-6 w-6 text-accent"
                  strokeWidth={1.5}
                  aria-hidden
                />
                <h3 className="mt-6 text-xl font-semibold">{service.title}</h3>
                <ul className="mt-4 space-y-1.5 text-sm text-muted">
                  {service.subItems.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </RevealItem>
            );
          })}
        </RevealStagger>
      </div>
    </section>
  );
}
