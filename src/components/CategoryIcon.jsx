import React from "react";

/*
  Realistic gray line icons (detailed, 48x48) - replaces emoji.
  Colour comes from CSS (currentColor) so it stays gray everywhere.
*/
const base = {
  viewBox: "0 0 48 48",
  width: 30,
  height: 30,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
};

const icons = {
  /* Hotel building with entrance, windows, flag */
  hotel: (
    <>
      <path d="M8 43V13l16-6 16 6v30" />
      <path d="M4 43h40" />
      <path d="M24 7V3" />
      <path d="M24 3h6l-2 2 2 2h-6" fill="currentColor" fillOpacity=".25" />
      <path d="M13 18h4M21 18h4M31 18h4" />
      <path d="M13 25h4M21 25h4M31 25h4" />
      <path d="M13 32h4M31 32h4" />
      <path d="M20 43V35a4 4 0 0 1 8 0v8" fill="currentColor" fillOpacity=".12" />
      <path d="M24 31v12" />
    </>
  ),
  /* Bed with headboard, pillows, duvet */
  bed: (
    <>
      <path d="M5 38V12" />
      <path d="M5 30h38v8" />
      <path d="M43 38v-9a6 6 0 0 0-6-6H21v7" />
      <rect x="8.5" y="21" width="9" height="6" rx="3" fill="currentColor" fillOpacity=".15" />
      <path d="M21 30h22" />
      <path d="M5 38h4M39 38h4" />
      <path d="M26 23v7M33 23v7" opacity=".5" />
    </>
  ),
  /* Cutlery + cloche for food & beverage */
  dining: (
    <>
      <path d="M6 28a14 14 0 0 1 28 0" />
      <path d="M4 28h32" />
      <path d="M3 33h34" />
      <path d="M20 14v-3" />
      <circle cx="20" cy="9.5" r="1.6" fill="currentColor" fillOpacity=".3" />
      <path d="M13 21a8 8 0 0 1 5-3" opacity=".5" />
      <path d="M42 6v34M38 6v8a4 4 0 0 0 8 0V6" />
    </>
  ),
  /* Swimming pool: ladder + water */
  pool: (
    <>
      <path d="M15 28V10a4 4 0 0 1 8 0" />
      <path d="M29 28V10a4 4 0 0 1 8 0" />
      <path d="M15 16h14M15 23h14" />
      <path d="M4 33c3.5-3 6.5-3 10 0s6.5 3 10 0 6.5-3 10 0 6.5 3 10 0" />
      <path d="M4 40c3.5-3 6.5-3 10 0s6.5 3 10 0 6.5-3 10 0 6.5 3 10 0" opacity=".55" />
    </>
  ),
  /* Paw print */
  paw: (
    <>
      <ellipse cx="11" cy="22" rx="3.6" ry="5" transform="rotate(-18 11 22)" fill="currentColor" fillOpacity=".15" />
      <ellipse cx="19" cy="13" rx="3.6" ry="5.2" transform="rotate(-6 19 13)" fill="currentColor" fillOpacity=".15" />
      <ellipse cx="29" cy="13" rx="3.6" ry="5.2" transform="rotate(6 29 13)" fill="currentColor" fillOpacity=".15" />
      <ellipse cx="37" cy="22" rx="3.6" ry="5" transform="rotate(18 37 22)" fill="currentColor" fillOpacity=".15" />
      <path d="M24 24c-6 0-11 6.5-11 11 0 4 3.5 5 6.5 5 2 0 3-1 4.5-1s2.500 1 4.500 1c3 0 6.500-1 6.500-5 0-4.500-5-11-11-11z" fill="currentColor" fillOpacity=".15" />
    </>
  ),
  /* Car, side view with windows and wheels */
  car: (
    <>
      <path d="M5 31v-6a3 3 0 0 1 2.2-2.900L12 21l4.500-8.500A3 3 0 0 1 19.100 11h10.800a3 3 0 0 1 2.600 1.500L37 21l4.200 1.100A3 3 0 0 1 43 25v6a2 2 0 0 1-2 2h-2" />
      <path d="M9 33H7a2 2 0 0 1-2-2" />
      <path d="M17 33h14" />
      <path d="M15 21l3.500-7h11L33 21z" fill="currentColor" fillOpacity=".12" />
      <path d="M24 14v7" />
      <circle cx="13" cy="33" r="4" />
      <circle cx="35" cy="33" r="4" />
      <circle cx="13" cy="33" r="1.200" fill="currentColor" />
      <circle cx="35" cy="33" r="1.200" fill="currentColor" />
      <path d="M7 27h3M38 27h3" opacity=".6" />
    </>
  ),
  /* Luggage / suitcase with handle and straps */
  luggage: (
    <>
      <rect x="7" y="14" width="34" height="26" rx="4" fill="currentColor" fillOpacity=".1" />
      <path d="M18 14v-3a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v3" />
      <path d="M16 14v26M32 14v26" opacity=".6" />
      <path d="M7 25h34" opacity=".6" />
      <rect x="21" y="23" width="6" height="5" rx="1" fill="currentColor" fillOpacity=".25" />
      <path d="M13 40v3M35 40v3" />
    </>
  ),
};

export default function CategoryIcon({ name, size = 30 }) {
  const node = icons[name] || icons.hotel;
  return (
    <svg {...base} width={size} height={size}>
      {node}
    </svg>
  );
}
