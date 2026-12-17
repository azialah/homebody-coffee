import { contact, business, iced, menu, slug, ticker } from "@/content";
import type { Metadata } from "next";
import { home, openGraph, siteUrl } from "@/site";

// Title and description come from the layout; only the home page claims "/".
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { ...openGraph, ...home, url: "/" },
};
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import DrinkLink from "@/components/DrinkLink";
import Footer from "@/components/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  "@id": `${siteUrl}/#cafe`,
  name: business.name,
  url: `${siteUrl}/`,
  image: [`${siteUrl}/og.jpg`, `${siteUrl}/images/sea-salt.webp`],
  logo: `${siteUrl}/icons/icon-512.png`,
  hasMenu: `${siteUrl}/menu`,
  slogan: business.tagline,
  foundingDate: business.founded,
  servesCuisine: "Coffee",
  priceRange: business.priceRange,
  hasMap: business.mapUrl,
  telephone: contact.whatsapp.replace(/ /g, ""),
  sameAs: [contact.facebook, contact.instagram],
  address: {
    "@type": "PostalAddress",
    streetAddress: business.street,
    addressLocality: business.locality,
    addressRegion: business.region,
    addressCountry: business.country,
  },
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <svg className="wave" viewBox="0 0 1440 54">
          <path
            fill="#fff9ed"
            d="M0 27Q180-17 360 27T720 27T1080 27T1440 27V54H0Z"
          />
        </svg>
        <div className="ticker" aria-hidden="true">
          <div>
            <p>
              {[0, 1, 2, 3].flatMap((n) =>
                ticker.map((word) => <span key={n + word}>{word}</span>),
              )}
            </p>
          </div>
        </div>
        <section id="menu">
          <div className="menu-inner">
            <small>{business.name}</small>
            <h2>Our menu</h2>
            <div className="groups">
              <div>
                <h3>
                  Iced Coffee <span>16 oz</span>
                </h3>
                <dl>
                  {iced.map((drink, i) => (
                    <div key={drink.id}>
                      <dt data-drink={drink.id}>
                        <DrinkLink index={i}>{drink.name}</DrinkLink>
                      </dt>
                      <dd>{drink.price}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="menu-more">
                <h3>More to try</h3>
                <p>
                  Hot drinks, non-coffee lattes, cookies, cheesecake and more.
                </p>
                <ul>
                  {menu.map((group) => (
                    <li key={group.title}>
                      <a href={`/menu#${slug(group.title)}`}>{group.title}</a>
                    </li>
                  ))}
                </ul>
                <a className="pill" href="/menu">
                  See the full menu →
                </a>
              </div>
            </div>
          </div>
        </section>
        <section id="story" className="story">
          <article>
            <svg viewBox="0 0 400 335" aria-hidden="true">
              <circle cx="200" cy="167" r="165" fill="#ffe17a" />
              <g
                fill="none"
                stroke="currentColor"
                style={{ color: "var(--b)" }}
                strokeWidth="10"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M76 162L199 58l124 104M110 140v122h181V140M151 163h86v25a43 40 0 0 1-86 0Zm87 5q47-7 26 22-9 10-27 8M184 146q-10-8 0-19m23 19q-10-8 0-19" />
              </g>
            </svg>
            <div>
              <small>Our story</small>
              <h2>
                A little piece
                <br />
                of home.
              </h2>
              <blockquote>“{business.story}”</blockquote>
              <a className="story-more" href="/story">
                Read our full story →
              </a>
            </div>
          </article>
        </section>
        <section id="visit">
          <small style={{ justifyContent: "center" }}>{business.name}</small>
          <h2>Come hang with us.</h2>
          <p>{business.fullAddress}</p>
          <a
            className="pill"
            href={business.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions ↗
          </a>
        </section>
      </main>
      <Footer />
    </>
  );
}
