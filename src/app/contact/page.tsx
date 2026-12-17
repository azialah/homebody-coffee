import type { Metadata } from "next";
import { business, contact } from "@/content";
import { openGraph } from "@/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import {
  FacebookIcon,
  InstagramIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/Icons";

const title = `Contact | ${business.name}, ${business.locality}`;
const description = `Message ${business.name} on WhatsApp, follow us on Facebook and Instagram, or get directions to the café in ${business.locality}, ${business.region}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { ...openGraph, url: "/contact", title, description },
};

const channels = [
  {
    label: "WhatsApp",
    value: contact.whatsapp,
    note: "Chat with us",
    href: contact.whatsappUrl,
    Icon: WhatsAppIcon,
  },
  {
    label: "Instagram",
    value: contact.instagramHandle,
    note: "Follow along",
    href: contact.instagram,
    Icon: InstagramIcon,
  },
  {
    label: "Facebook",
    value: business.name,
    note: "Say hi on Facebook",
    href: contact.facebook,
    Icon: FacebookIcon,
  },
  {
    label: "Visit",
    value: business.fullAddress,
    note: "Get directions",
    href: business.mapUrl,
    Icon: PinIcon,
  },
];

export default function ContactPage() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header base="/" />
      <main id="main" className="page">
        <div className="page-intro">
          <small>{business.name}</small>
          <h1>Say hello</h1>
          <p>Message us, follow along, or come by for a cup.</p>
        </div>
        <section className="contact">
          <ul className="contact-list">
            {channels.map(({ label, value, note, href, Icon }) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  <span className="contact-icon">
                    <Icon />
                  </span>
                  <span className="contact-text">
                    <small>{label}</small>
                    <strong>{value}</strong>
                    <span>{note} ↗</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
