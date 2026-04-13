"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const IMAGES = [
  "/images/hero-01.png",
  "/images/hero-02.png",
  "/images/hero-03.png",
  "/images/hero-04.png",
  "/images/hero-05.png",
  "/images/hero-06.png",
  "/images/hero-07.png",
  "/images/hero-08.png",
  "/images/hero-09.png",
  "/images/hero-10.png",
  "/images/hero-11.png",
  "/images/hero-12.png",
];

const INTERVAL_MS = 5500;

export default function HeroBackground() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setActive((i) => (i + 1) % IMAGES.length);
    }, INTERVAL_MS);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden" aria-hidden>
      {IMAGES.map((src, i) => (
        <div
          key={src}
          className="absolute inset-0 transition-opacity duration-2000 ease-in-out"
          style={{ opacity: i === active ? 1 : 0 }}
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="100vw"
            priority={i === 0}
            className="object-cover"
          />
        </div>
      ))}
      <div className="absolute inset-0 bg-linear-to-r from-bg via-bg/80 to-bg/40" />
      <div className="absolute inset-0 bg-linear-to-t from-bg via-bg/50 to-transparent" />
    </div>
  );
}
