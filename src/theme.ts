// Site theme = the hero colour of the drink the visitor last picked, saved in this
// browser only (localStorage). No saved drink: the default brand blue.
import { iced } from "@/content";

const KEY = "homebody:drink";

export const savedDrinkIndex = () => {
  try {
    const id = localStorage.getItem(KEY);
    return iced.findIndex((d) => d.id === id);
  } catch {
    return -1; // storage blocked (private mode, settings)
  }
};

export const saveDrink = (id: string) => {
  try {
    localStorage.setItem(KEY, id);
  } catch {}
};

// Sets the brand colour for the whole page and the browser/PWA bar.
export const applyTheme = (color: string) => {
  document.documentElement.style.setProperty("--b", color);
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", color);
};

// Runs in <head> before first paint so a saved colour never flashes blue.
const colors = Object.fromEntries(iced.map((d) => [d.id, d.hero]));
export const themeScript = `(()=>{try{var c=${JSON.stringify(colors)}[localStorage.getItem(${JSON.stringify(KEY)})];if(!c)return;document.documentElement.style.setProperty("--b",c);var m=function(){var e=document.querySelector('meta[name="theme-color"]');e&&e.setAttribute("content",c)};m();document.addEventListener("DOMContentLoaded",m)}catch(e){}})()`;
