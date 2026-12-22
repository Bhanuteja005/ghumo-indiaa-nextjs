import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Route } from "lucide-react";
import { destinations, introduction } from "@/lib/data";

export function FlightPath({ className = "" }: { className?: string }) {
  return <div className={`flight-path ${className}`} aria-hidden="true" />;
}
export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-photo" />
      <div className="hero-panel" data-reveal>
        <FlightPath className="left-flight" />
        <FlightPath className="right-flight" />
        <p className="eyebrow">Get unforgettable pleasure with us</p>
        <h1 id="hero-title">
          Journey Your <span>Dream</span> <br />
          Destination
        </h1>
        <div className="hero-actions">
          <Link href="/tour-packages" className="button button-blue">
            Explore Tours <ArrowUpRight size={18} />
          </Link>
          <Link href="/contact" className="button">
            Contact Us <ArrowUpRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}
export function Destinations() {
  return (
    <section className="destinations section-tint" id="destinations">
      <div className="container">
        <div className="destination-heading" data-reveal>
          <div>
            <p className="eyebrow">Best Place For You</p>
            <h2>Popular Destinations</h2>
          </div>
          <div className="destination-intro">
            <h3>
              <span>850+</span> Destinations
            </h3>
            <p>
              Discover remarkable places, local stories and new adventures. Find your next journey
              with Ghumo Indiaa.
            </p>
          </div>
        </div>
        <div className="destination-grid">
          {destinations.map((destination, i) => (
            <Link
              href={`/tour-packages?destination=${destination.name}`}
              className="destination-card"
              key={destination.name}
              data-reveal
              style={{ transitionDelay: `${i * 90}ms` }}
            >
              <div className="destination-photo">
                <Image
                  src={destination.image}
                  alt={destination.alt}
                  fill
                  sizes="(max-width: 700px) 90vw, 30vw"
                />
              </div>
              <h3>{destination.name}</h3>
              <p>
                {destination.count} listing{destination.count > 1 ? "s" : ""}
              </p>
              <span className="round-link">
                <ArrowUpRight size={18} />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
export function AboutSection({ standalone = false }: { standalone?: boolean }) {
  return (
    <section className={`about-section ${standalone ? "standalone" : ""}`}>
      <div className="container">
        <Link href="/tour-packages" className="button all-destinations">
          View All Destination <ArrowUpRight size={18} />
        </Link>
        <div className="about-grid">
          <div className="about-image" data-reveal>
            <Image
              src="/images/traveler.png"
              alt="Traveler with a suitcase, ready for her next adventure"
              width={580}
              height={660}
              loading={standalone ? "eager" : "lazy"}
              sizes="(max-width: 700px) 95vw, 45vw"
            />
          </div>
          <div className="about-copy" data-reveal>
            <p className="eyebrow">Lets Go Together</p>
            <h2>We Take You The Places, You Make The Memory</h2>
            <p className="muted">{introduction}</p>
            <div className="feature-box">
              <span>
                <Route size={30} />
              </span>
              <div>
                <h3>Exclusive Trips</h3>
                <p className="muted">
                  Thoughtfully planned journeys for the places you have always wanted to explore.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
export function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="container page-title">
      <h1>{children}</h1>
    </div>
  );
}
