import MobileMenu from "./MobileMenu";

// `base` is "" on the home page (in-page links slide) and "/" on other pages.
export default function Header({ base = "" }: { base?: string }) {
  return (
    <header id="top">
      <a href={base || "#top"} className="logo">
        <img src="/images/wordmark.png" alt="Homebody Cafe" />
      </a>
      <nav>
        <a href="/menu">Our menu</a>
        <a href="/story">Our story</a>
        <a href="/contact">Contact</a>
        <a className="pill" href={`${base}#visit`}>
          Visit us ↓
        </a>
      </nav>
      <MobileMenu
        items={[
          {
            label: "Iced drinks",
            ariaLabel: "Iced drinks",
            link: `${base}#drinks`,
          },
          { label: "Our menu", ariaLabel: "Full menu", link: "/menu" },
          { label: "Our story", ariaLabel: "Our story", link: "/story" },
          { label: "Contact", ariaLabel: "Contact", link: "/contact" },
          { label: "Visit us", ariaLabel: "Visit us", link: `${base}#visit` },
        ]}
      />
    </header>
  );
}
