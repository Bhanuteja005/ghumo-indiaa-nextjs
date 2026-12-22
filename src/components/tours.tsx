"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowUpRight,
  CalendarDays,
  Check,
  ChevronLeft,
  ChevronRight,
  Star,
  UserRound,
  X,
} from "lucide-react";
import { destinations, testimonials, tours, type Destination, type Tour } from "@/lib/data";
import { FlightPath } from "./sections";

export function BookingButton({ tour }: { tour: Tour }) {
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [message, setMessage] = useState("");
  const [draft, setDraft] = useState({ name: "", date: "", travelers: "2", notes: "" });
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (open) {
      dialog.current?.showModal();
      document.body.classList.add("dialog-open");
    } else {
      dialog.current?.close();
      document.body.classList.remove("dialog-open");
    }
    return () => document.body.classList.remove("dialog-open");
  }, [open]);
  function close() {
    setOpen(false);
    setReady(false);
    trigger.current?.focus();
  }
  return (
    <>
      <button ref={trigger} className="button book-button" onClick={() => setOpen(true)}>
        Book Now
      </button>
      <dialog
        ref={dialog}
        className="booking-dialog"
        data-lenis-prevent
        aria-labelledby={`booking-title-${tour.slug}`}
        onCancel={close}
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
      >
        <button
          type="button"
          className="close-dialog icon-button"
          onClick={close}
          aria-label="Close booking enquiry"
        >
          <X />
        </button>
        <div className="booking-top">
          <span className="eyebrow">Your next adventure</span>
          <h2 id={`booking-title-${tour.slug}`}>{tour.title}</h2>
          <p>
            {tour.days} {tour.days === 1 ? "day" : "days"} · From ₹
            {tour.price.toLocaleString("en-IN")} per person
          </p>
        </div>
        {ready ? (
          <div className="booking-ready" role="status">
            <span className="success-icon">
              <Check />
            </span>
            <h3>Your enquiry is ready</h3>
            <p>
              Continue on WhatsApp to send your request to the travel team. Availability and the
              final itinerary will be confirmed by the team.
            </p>
            <a
              className="button"
              href={`https://wa.me/918384858662?text=${encodeURIComponent(message)}`}
              target="_blank"
              rel="noreferrer"
            >
              Continue on WhatsApp <ArrowUpRight size={18} />
            </a>
            <button className="text-button" onClick={() => setReady(false)}>
              Edit details
            </button>
          </div>
        ) : (
          <form
            className="booking-form"
            onSubmit={(e) => {
              e.preventDefault();
              const data = new FormData(e.currentTarget);
              setDraft({
                name: String(data.get("name")),
                date: String(data.get("date")),
                travelers: String(data.get("travelers")),
                notes: String(data.get("notes") || ""),
              });
              setMessage(
                `Hello Ghumo Indiaa! I am interested in ${tour.title}. Name: ${data.get("name")}. Travel date: ${data.get("date")}. Travelers: ${data.get("travelers")}. ${data.get("notes") || ""}`,
              );
              setReady(true);
            }}
          >
            <label>
              Your name
              <input
                name="name"
                defaultValue={draft.name}
                autoComplete="name"
                required
                minLength={2}
                placeholder="Full name"
              />
            </label>
            <div className="form-row">
              <label>
                Travel date
                <input
                  name="date"
                  defaultValue={draft.date}
                  type="date"
                  min={new Date().toLocaleDateString("en-CA")}
                  required
                />
              </label>
              <label>
                Travelers
                <select name="travelers" aria-label="Travelers" defaultValue={draft.travelers}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "person" : "people"}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <label>
              Anything else?
              <textarea
                name="notes"
                defaultValue={draft.notes}
                rows={3}
                placeholder="Tell us about your plans (optional)"
                maxLength={1000}
              />
            </label>
            <p className="form-note">
              This frontend prepares an enquiry. Nothing is booked or sent until you continue in
              WhatsApp.
            </p>
            <button className="button" type="submit">
              Prepare My Enquiry <ArrowUpRight size={18} />
            </button>
          </form>
        )}
      </dialog>
    </>
  );
}

export function TourCard({ tour }: { tour: Tour }) {
  return (
    <motion.article
      className="tour-card"
      layout
      initial={false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <Link
        className="tour-photo"
        href={`/tour-packages/${tour.slug}`}
        aria-label={`View ${tour.title}`}
      >
        <Image
          src={tour.image}
          alt={`${tour.destination}: ${tour.places[0]}`}
          fill
          sizes="(max-width: 700px) 90vw, (max-width: 1000px) 45vw, 30vw"
        />
        <span className="rating">
          <Star size={19} fill="currentColor" />
          <span>4.9</span>
        </span>
      </Link>
      <div className="tour-meta">
        <span>
          <CalendarDays size={18} />
          {tour.days} {tour.days === 1 ? "Day" : "Days"}
        </span>
        <i />
        <span>
          <UserRound size={18} />
          Per Person
        </span>
      </div>
      <div className="tour-body">
        <div className="tour-title-row">
          <h3>
            <Link href={`/tour-packages/${tour.slug}`}>{tour.title}</Link>
          </h3>
          <div className="tour-price">
            <strong>₹ {tour.price}/</strong>
            <span>Only</span>
          </div>
        </div>
        <ul>
          {tour.places.map((place, i) => (
            <li key={`${place}-${i}`}>{place}</li>
          ))}
        </ul>
        <BookingButton tour={tour} />
      </div>
    </motion.article>
  );
}

export function Packages({
  full = false,
  initialDestination = "Delhi",
}: {
  full?: boolean;
  initialDestination?: Destination;
}) {
  const [active, setActive] = useState<Destination>(initialDestination);
  const [sort, setSort] = useState("recommended");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const matching = tours
    .filter((t) => t.destination === active)
    .sort((a, b) =>
      sort === "price-low" ? a.price - b.price : sort === "duration" ? a.days - b.days : 0,
    );
  const groups = full ? destinations.map((d) => d.name) : [active];
  return (
    <section className={`packages section-tint ${full ? "packages-full" : ""}`} id="packages">
      <div className="container">
        <div className="section-heading" data-reveal>
          <p className="eyebrow">Best Packages</p>
          <h2>Affordable Packages</h2>
        </div>
        {!full && (
          <div
            className="package-tabs"
            role="tablist"
            aria-label="Tour destinations"
            onKeyDown={(e) => {
              const index = destinations.findIndex((d) => d.name === active);
              let next = index;
              if (e.key === "ArrowRight") next = (index + 1) % 3;
              else if (e.key === "ArrowLeft") next = (index + 2) % 3;
              else if (e.key === "Home") next = 0;
              else if (e.key === "End") next = 2;
              else return;
              e.preventDefault();
              setActive(destinations[next].name);
              refs.current[next]?.focus();
            }}
          >
            {destinations.map((d, i) => (
              <button
                ref={(el) => {
                  refs.current[i] = el;
                }}
                key={d.name}
                role="tab"
                id={`tab-${d.name}`}
                aria-selected={active === d.name}
                aria-controls="destination-tours"
                tabIndex={active === d.name ? 0 : -1}
                className={active === d.name ? "active" : ""}
                onClick={() => setActive(d.name)}
              >
                {d.name}
              </button>
            ))}
          </div>
        )}
        {groups.map((group) => (
          <div
            key={group}
            id={full ? group.toLowerCase() : "destination-tours"}
            role={full ? undefined : "tabpanel"}
            aria-labelledby={full ? undefined : `tab-${active}`}
            className="package-group"
          >
            {full && <h3 className="destination-label">{group}</h3>}
            <div className="tour-grid">
              <AnimatePresence mode="popLayout">
                {(full ? tours.filter((t) => t.destination === group) : matching).map((t) => (
                  <TourCard tour={t} key={t.slug} />
                ))}
              </AnimatePresence>
            </div>
          </div>
        ))}
        {!full && (
          <div className="package-bottom">
            <Link href="/tour-packages" className="text-link">
              View all tour packages <ArrowUpRight size={18} />
            </Link>
            <label className="sort-control">
              Sort by
              <select
                aria-label="Sort packages"
                value={sort}
                onChange={(e) => setSort(e.target.value)}
              >
                <option value="recommended">Recommended</option>
                <option value="price-low">Price: low to high</option>
                <option value="duration">Shortest trip</option>
              </select>
            </label>
          </div>
        )}
      </div>
    </section>
  );
}

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6500);
    return () => clearInterval(timer);
  }, [paused]);
  return (
    <section
      className="testimonials"
      aria-label="Traveler reviews"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false);
      }}
    >
      <div className="container">
        <div className="review-panel" data-reveal>
          <FlightPath />
          <p className="eyebrow">Why Choose Us</p>
          <h2>
            Top Reviews For
            <br />
            Our Clients
          </h2>
          <div className="review-card" aria-live="off">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                transition={{ duration: 0.25 }}
              >
                <p>{testimonials[index].text}</p>
                <strong>{testimonials[index].name}</strong>
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="review-controls">
            <button
              className="icon-button"
              aria-label="Previous review"
              onClick={() => setIndex((index + 2) % 3)}
            >
              <ChevronLeft size={19} />
            </button>
            <div>
              {testimonials.map((t, i) => (
                <button
                  className={`review-dot ${i === index ? "active" : ""}`}
                  key={t.name}
                  aria-label={`Show review ${i + 1}`}
                  aria-pressed={i === index}
                  onClick={() => setIndex(i)}
                />
              ))}
            </div>
            <button
              className="icon-button"
              aria-label="Next review"
              onClick={() => setIndex((index + 1) % 3)}
            >
              <ChevronRight size={19} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
