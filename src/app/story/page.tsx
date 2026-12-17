import type { Metadata } from "next";
import { business, storyPage } from "@/content";
import { openGraph } from "@/site";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import StoryDrop from "@/components/StoryDrop";

const title = `Our story | ${business.name}, ${business.locality}`;
const description = `How ${business.name} in ${business.locality}, ${business.region} got its name, and what we pour.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/story" },
  openGraph: { ...openGraph, url: "/story", title, description },
};

export default function StoryPage() {
  const [name, ...rest] = storyPage.chapters;
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header base="/" />
      <main id="main" className="page">
        <div className="page-intro">
          <small>Our story</small>
          <h1>A little piece of home.</h1>
          <p>{storyPage.lead}</p>
        </div>
        <section className="story-stage">
          <StoryDrop />
          <p className="story-hint">Scroll, and watch them land.</p>
        </section>
        <section className="story-chapters">
          <article className="chapter">
            <h2>{name.title}</h2>
            <blockquote>“{business.story}”</blockquote>
            <p>{name.body}</p>
          </article>
          {rest.map((c) => (
            <article key={c.title} className="chapter">
              <h2>{c.title}</h2>
              <p>{c.body}</p>
            </article>
          ))}
          <div className="story-cta">
            <a className="pill" href="/menu">
              See the menu →
            </a>
            <a className="pill pill-line" href="/contact">
              Say hello →
            </a>
          </div>
        </section>
      </main>
      <Footer base="/" />
    </>
  );
}
