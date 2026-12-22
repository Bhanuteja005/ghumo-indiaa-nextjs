import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarDays, MapPin, ArrowLeft, Check } from "lucide-react";
import { tours } from "@/lib/data";
import { BookingButton } from "@/components/tours";
export function generateStaticParams() {
  return tours.map((t) => ({ slug: t.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const tour = tours.find((t) => t.slug === slug);
  return { title: tour?.title || "Tour not found", description: tour?.summary };
}
export default async function TourDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const tour = tours.find((t) => t.slug === slug);
  if (!tour) notFound();
  return (
    <div className="tour-detail container">
      <Link href="/tour-packages" className="text-link">
        <ArrowLeft size={17} /> All tour packages
      </Link>
      <div className="detail-grid">
        <div>
          <div className="detail-image">
            <Image
              src={tour.image}
              alt={tour.places[0]}
              fill
              priority
              sizes="(max-width: 700px) 95vw, 60vw"
            />
          </div>
          <p className="eyebrow detail-destination">
            <MapPin size={18} />
            {tour.destination}
          </p>
          <h1>{tour.title}</h1>
          <p className="muted detail-summary">{tour.summary}</p>
          <h2>Places You’ll Explore</h2>
          <ul className="detail-places">
            {tour.places.map((p, i) => (
              <li key={`${p}-${i}`}>
                <Check size={17} />
                {p}
              </li>
            ))}
          </ul>
          <div className="travel-note">
            <h3>Make it your journey</h3>
            <p>
              Contact the team to confirm travel dates, availability, accommodation, transport and
              inclusions before booking. Displayed prices are the reference starting prices.
            </p>
          </div>
        </div>
        <aside className="booking-aside">
          <p className="eyebrow">Let’s go together</p>
          <h2>Plan Your Adventure</h2>
          <p className="aside-price">
            ₹{tour.price.toLocaleString("en-IN")}
            <small>/ per person</small>
          </p>
          <p className="tour-meta">
            <CalendarDays size={18} />
            {tour.days} {tour.days === 1 ? "day" : "days"}
            {tour.nights > 0 ? ` · ${tour.nights} nights` : ""}
          </p>
          <p>Tell us your dates and we’ll help you take the next step.</p>
          <BookingButton tour={tour} />
          <p className="form-note">Enquiry only. No payment is collected on this website.</p>
        </aside>
      </div>
    </div>
  );
}
