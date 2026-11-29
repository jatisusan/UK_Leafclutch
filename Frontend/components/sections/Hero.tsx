import type { HeroData } from "@/types/content";
import { Reveal } from "../ui/Reveal";
import Button from "../ui/Button";

const Hero = ({ data }: { data: HeroData }) => {
  const { eyebrow, heading, body, primary_cta, secondary_cta } = data;
  return (
    <section
      aria-labelledby="hero-heading"
      className="section-padding -mt-20 pt-28 sm:pt-32 lg:pt-36 relative min-h-150 lg:min-h-175 bg-[url('/hero-bg.webp')] bg-cover bg-center bg-no-repeat"
    >
      <div className="section-inner flex-center text-center">
        <Reveal>
          <div className="mx-auto flex-center flex-col mb-6">
            <h1
              id="hero-heading"
              data-split
              className="hero-heading-text uppercase text-primary"
            >
              {heading}
            </h1>

            <p
              data-reveal
              className="mt-5 max-w-xl text-lg leading-relaxed text-text-medium"
            >
              {body}
            </p>

            <div className="mt-8 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <Button
                href={primary_cta.href}
                label={primary_cta.label}
                variant="primary"
                showArrow
                enquireLocation="hero"
                className="text-background"
              />
              <Button
                href={secondary_cta.href}
                label={secondary_cta.label}
                variant="outline"
                showArrow
              />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Hero;
