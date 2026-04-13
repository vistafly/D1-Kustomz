import type { LucideIcon } from "lucide-react";
import {
  SprayCan,
  Sparkles,
  Hammer,
  Layers,
  Wrench,
  Disc3,
  Wind,
  Droplets,
  Flame,
} from "lucide-react";

export type Service = {
  slug: string;
  title: string;
  blurb: string;
  longDescription: string;
  bullets: string[];
  icon: LucideIcon;
};

export const SERVICES: Service[] = [
  {
    slug: "paint-match",
    title: "Paint Match",
    blurb: "Factory-accurate color matching for seamless repairs and panel blends.",
    longDescription:
      "Computerized spectrophotometer readings paired with hand-mixed tints get your repair invisible against the surrounding panels — no guess-work, no halo.",
    bullets: [
      "Spectro scanning on every job",
      "Tri-coat & pearl matching",
      "Panel blending for zero visible seams",
      "Single-stage, base/clear, and custom formulas",
    ],
    icon: SprayCan,
  },
  {
    slug: "paint-corrections",
    title: "Paint Corrections",
    blurb: "Cut swirls, oxidation, and scratches. Restore depth and gloss.",
    longDescription:
      "Multi-stage machine polishing removes defects down to the clear-coat level and brings back the wet look factory paint loses after years in the Valley sun.",
    bullets: [
      "1-step enhancement polish",
      "2-stage correction",
      "Wet-sand + cut for heavy defects",
      "Ceramic-ready prep",
    ],
    icon: Sparkles,
  },
  {
    slug: "restoration-body-work",
    title: "Restoration Body Work",
    blurb: "Rust repair, metal fab, and full builds on classics and trucks.",
    longDescription:
      "From rot cut-outs and patch panels to full rotisserie strip-downs, we bring classic iron back to fighting shape — the right way, not the fast way.",
    bullets: [
      "Rust cut & patch panel fab",
      "Frame & floor repair",
      "Full body-off restorations",
      "Classic truck specialists",
    ],
    icon: Hammer,
  },
  {
    slug: "fiberglass-repairs",
    title: "Fiberglass Repairs",
    blurb: "Cracks, stress fractures, and shattered panels rebuilt stronger than new.",
    longDescription:
      "Bumpers, fenders, hoods, boat hulls — we laminate, reinforce, and refinish fiberglass so it holds up long-term, not just until the next wash.",
    bullets: [
      "Structural laminations",
      "Gelcoat repair & color match",
      "Custom mold & fabrication",
      "Marine & automotive glass",
    ],
    icon: Layers,
  },
  {
    slug: "body-and-trim",
    title: "Body & Trim",
    blurb: "Dent repair, panel swaps, trim alignment, and gap tuning.",
    longDescription:
      "Door dings, collision panels, misaligned tailgates, cracked trim — we make it line up and latch right. Every gap gets checked, nothing leaves until it's square.",
    bullets: [
      "Collision panel replacement",
      "Dent & crease repair",
      "Trim & moulding install",
      "Door, hood & gap alignment",
    ],
    icon: Wrench,
  },
  {
    slug: "brakes",
    title: "Brakes",
    blurb: "Pads, rotors, lines, and full systems — stopping power you can trust.",
    longDescription:
      "Daily drivers, tow rigs, show trucks — we spec and install brake systems that match how you actually use the vehicle. No shortcuts on the part that keeps you alive.",
    bullets: [
      "Pad & rotor service",
      "Caliper rebuild & replacement",
      "Brake line fabrication",
      "Big-brake upgrade installs",
    ],
    icon: Disc3,
  },
  {
    slug: "exhaust",
    title: "Exhaust",
    blurb: "Custom bends, cat-back systems, and header installs.",
    longDescription:
      "Mandrel-bent pipe, TIG-welded joints, tucked tailpipes — whether you want quiet, mean, or race-loud, we build it clean and route it right.",
    bullets: [
      "Cat-back & axle-back systems",
      "Custom mandrel bends",
      "Header & downpipe installs",
      "Muffler & tip fabrication",
    ],
    icon: Wind,
  },
  {
    slug: "oil-change",
    title: "Oil Change",
    blurb: "Full synthetic, conventional, and diesel. In and out.",
    longDescription:
      "Yeah, we do oil changes too. Full synthetics, diesel services, filter swaps, and a real under-car inspection while it's on the lift.",
    bullets: [
      "Full synthetic & blends",
      "Diesel & heavy-duty",
      "Filter & drain plug replacement",
      "Under-car inspection included",
    ],
    icon: Droplets,
  },
  {
    slug: "welding",
    title: "Welding",
    blurb: "MIG, TIG, and stick — aluminum, steel, and stainless.",
    longDescription:
      "Chassis work, bumper builds, exhaust, brackets, trailer repair — clean beads, strong penetration, and proper prep on every joint.",
    bullets: [
      "MIG, TIG, and stick",
      "Aluminum & stainless",
      "Chassis & structural welds",
      "Custom brackets & fabrication",
    ],
    icon: Flame,
  },
];
