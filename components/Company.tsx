"use client";

import { useRef } from "react";

type Props = { name: string; url: string; preview: string; caption: string };

const WIDTH = 320;
const HEIGHT = 236;

export function Company({ name, url, preview, caption }: Props) {
  const card = useRef<HTMLSpanElement>(null);

  function follow(e: React.MouseEvent) {
    const el = card.current;
    if (!el) return;
    const x = Math.max(12, Math.min(e.clientX + 18, window.innerWidth - WIDTH - 12));
    const below = e.clientY + 22;
    const y = below + HEIGHT > window.innerHeight ? e.clientY - HEIGHT - 14 : below;
    el.style.transform = `translate(${x}px, ${y}px)`;
    el.dataset.open = "true";
  }

  function hide() {
    if (card.current) card.current.dataset.open = "false";
  }

  return (
    <>
      <a className="company" href={url} target="_blank" rel="noopener noreferrer" onMouseEnter={follow} onMouseMove={follow} onMouseLeave={hide}>
        {name}
      </a>
      <span ref={card} className="preview" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={preview} width={720} height={450} alt="" loading="lazy" decoding="async" />
        <span className="mono">{caption}</span>
      </span>
    </>
  );
}
