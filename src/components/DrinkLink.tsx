"use client";

// Menu entry that switches the hero picker to this drink (Hero listens for the event).
export default function DrinkLink({
  index,
  children,
}: {
  index: number;
  children: React.ReactNode;
}) {
  return (
    <a
      href="#drinks"
      onClick={() =>
        window.dispatchEvent(
          new CustomEvent("homebody:drink", { detail: index }),
        )
      }
    >
      {children}
    </a>
  );
}
