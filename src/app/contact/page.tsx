import type { Metadata } from "next";
import { PageTitle } from "@/components/sections";
import { contact } from "@/lib/data";
export const metadata: Metadata = { title: "Contact" };
export default function ContactPage() {
  return (
    <>
      <PageTitle>Contact</PageTitle>
      <section className="contact-section container">
        <iframe
          title="Greater Noida map"
          src="https://maps.google.com/maps?q=Greater%20Noida%20&t=m&z=10&output=embed&iwloc=near"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
        <div className="contact-info" data-reveal>
          <h2>Contact Info</h2>
          <div>
            <h3>Address</h3>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Beta+Plaza+Greater+Noida"
              target="_blank"
              rel="noreferrer"
            >
              {contact.address}
            </a>
          </div>
          <div>
            <h3>Email Us</h3>
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
          </div>
          <div>
            <h3>Call Us</h3>
            <a href="tel:+918384858662">{contact.phone}</a>
          </div>
        </div>
      </section>
    </>
  );
}
