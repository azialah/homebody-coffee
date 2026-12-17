import type { Metadata } from "next";
import { business, iced, menu, slug } from "@/content";
import { openGraph, siteUrl } from "@/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import MenuCards from "@/components/MenuCards";

const title = `Menu | ${business.name}, ${business.locality}`;
const description = `Iced coffee, hot drinks, non-coffee drinks and food at ${business.name} in ${business.locality}, ${business.region}, with prices.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/menu" },
  openGraph: { ...openGraph, url: "/menu", title, description },
};

// "₱120" → { price: "120", priceCurrency: "PHP" }; "Ask in store" has no offer.
const offer = (price: string) =>
  /^₱\d+$/.test(price)
    ? { "@type": "Offer", price: price.slice(1), priceCurrency: "PHP" }
    : undefined;

const sections = [
  { title: "Iced Coffee", size: "16 oz", items: iced },
  ...menu,
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Menu",
  "@id": `${siteUrl}/menu#menu`,
  name: `${business.name} menu`,
  url: `${siteUrl}/menu`,
  inLanguage: "en",
  hasMenuSection: sections.map((section) => ({
    "@type": "MenuSection",
    name: section.title,
    hasMenuItem: section.items.map((item) => ({
      "@type": "MenuItem",
      name: item.name,
      offers: offer(item.price),
    })),
  })),
};

export default function MenuPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header base="/" />
      <main id="main" className="menu-page">
        <div className="menu-intro">
          <small>{business.name}</small>
          <h1>Our menu</h1>
        </div>
        <section>
          <nav className="menu-tabs" aria-label="Menu categories">
            {sections.map((section) => (
              <a key={section.title} href={`#${slug(section.title)}`}>
                {section.title}
              </a>
            ))}
          </nav>
          <div className="menu-inner">
            <div id={slug("Iced Coffee")} className="menu-block">
              <h2>
                Iced Coffee <span>16 oz</span>
              </h2>
              <MenuCards />
            </div>
            <div className="groups">
              {menu.map((group) => (
                <div
                  key={group.title}
                  id={slug(group.title)}
                  className="menu-block"
                >
                  <h3>
                    {group.title} {group.size && <span>{group.size}</span>}
                  </h3>
                  <dl>
                    {group.items.map((item) => (
                      <div key={item.name}>
                        <dt>{item.name}</dt>
                        <dd>{item.price}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
