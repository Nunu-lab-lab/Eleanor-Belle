import SubscribeForm from "./SubscribeForm";
import GlassIcon from "./originkit/ui/glass-icon";
import { brand } from "../lib/config";
import SlideUpText from "./SlideUpText";

const WORD = "SOON";

export default function ComingSoon() {
  return (
    <main className="cs-page">
      <p className="cs-brand">{brand.name}</p>

      {/* Floating stars */}
      <span className="star star-1" aria-hidden="true" />
      <span className="star star-2" aria-hidden="true" />
      <span className="star star-3" aria-hidden="true" />
      <span className="star star-4" aria-hidden="true" />
      <span className="star star-5" aria-hidden="true" />

      <div className="cs-content">
        <p className="cs-eyebrow">Fashion Designer Kit</p>

        {/* Headline with the glass ring laid over it */}
        <div className="cs-hero">
          <span className="cs-coming">Coming</span>

          <h1 className="bubble-word" aria-label={WORD}>
            {WORD.split("").map((letter, i) => (
              <span
                key={i}
                className="bubble-letter"
                aria-hidden="true"
                style={{ "--i": i } as React.CSSProperties}
              >
                {letter}
              </span>
            ))}
          </h1>

          <div className="cs-ring" aria-hidden="true">
            <GlassIcon
              shape="Torus"
              size={85}
              speed={15}
              background="transparent"
              backdrop={{ type: "None" }}
              glass={{ tint: "#e6d0ff", chromatic: 30, frost: 10 }}
            />
          </div>
        </div>

        <p className="cs-tagline">{brand.tagline}</p>

        <SlideUpText
          text="Stay tuned"
          className="cs-stay"
        />

        <SubscribeForm />

        <a
          className="cs-instagram"
          href={brand.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          {brand.instagramHandle}
        </a>
      </div>
    </main>
  );
}