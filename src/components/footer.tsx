import Link from "next/link";
import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { contact, introduction, navigation } from "@/lib/data";
export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <Link href="/" className="footer-logo" aria-label="Ghumo Indiaa home">
          <Image src="/images/logo.png" alt="ghumoindiaa" width={135} height={45} />
        </Link>
        <div className="footer-columns">
          <div>
            <h2>About</h2>
            <p>{introduction}</p>
          </div>
          <div>
            <h2>Menu</h2>
            <nav aria-label="Footer navigation">
              {navigation.map((item) => (
                <Link href={item.href} key={item.href}>
                  {item.label === "Tour Blogs"
                    ? "Blog"
                    : item.label === "Contact"
                      ? "Contact Us"
                      : item.label}
                </Link>
              ))}
            </nav>
          </div>
          <div>
            <h2>Get in touch</h2>
            <address>
              <a
                href="https://www.google.com/maps/search/?api=1&query=Beta+Plaza+Greater+Noida"
                target="_blank"
                rel="noreferrer"
              >
                <MapPin />
                <span>{contact.address}</span>
              </a>
              <a href={`mailto:${contact.email}`}>
                <Mail />
                <span>{contact.email}</span>
              </a>
              <a href="tel:+918384858662">
                <Phone />
                <span>{contact.phone}</span>
              </a>
            </address>
          </div>
        </div>
      </div>
    </footer>
  );
}
