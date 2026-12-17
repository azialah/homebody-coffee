"use client";

import { useRef, useState } from "react";
import { iced, type IcedDrink } from "@/content";

// Iced drinks as product cards; a card opens a quick view in the drink's hero colour.
// No cart: the cafe does not take orders online.
export default function MenuCards() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [drink, setDrink] = useState<IcedDrink>(iced[0]);

  const open = (next: IcedDrink) => {
    setDrink(next);
    dialog.current!.showModal();
  };

  return (
    <>
      <ul className="menu-cards">
        {iced.map((item) => (
          <li key={item.id}>
            <button type="button" onClick={() => open(item)}>
              <span className="menu-card-art" style={{ background: item.tint }}>
                <img src={`/images/${item.id}.webp`} alt="" loading="lazy" />
              </span>
              <strong>{item.name}</strong>
              <span>16 oz · {item.price}</span>
            </button>
          </li>
        ))}
      </ul>
      <dialog
        ref={dialog}
        className="quick-view"
        style={{ background: drink.hero }}
        aria-labelledby="quick-view-name"
        // A click on the backdrop lands on the dialog element itself.
        onClick={(event) =>
          event.target === event.currentTarget && dialog.current!.close()
        }
      >
        <span className="menu-card-art" style={{ background: drink.tint }}>
          <img
            src={`/images/${drink.id}.webp`}
            alt={`Iced ${drink.name} in a Homebody cup`}
          />
        </span>
        <div>
          <small>Iced coffee · 16 oz</small>
          <h2 id="quick-view-name">{drink.name}</h2>
          <p>{drink.price}</p>
          <form method="dialog">
            <button className="pill">Close</button>
          </form>
        </div>
      </dialog>
    </>
  );
}
