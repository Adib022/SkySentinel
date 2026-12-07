import { site } from "../data/site";

export function splitPlaceholders(e) {
  return e.split(/\[\[(.+?)\]\]/g);
}

export const pad2 = (e) => String(e).padStart(2, `0`);

export const currentYear = new Date().getFullYear();

export function getLocalTime() {
  return new Intl.DateTimeFormat(`en-GB`, {
    hour: `2-digit`,
    minute: `2-digit`,
    hour12: !1,
    timeZone: site.timeZone,
  }).format(new Date());
}

export const EASE = [0.16, 1, 0.3, 1];
