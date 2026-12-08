"use client";

import { useEffect, useRef } from "react";

const W = 160;
const H = 192;
const DARK = [26, 63, 196];
const LIGHT = [253, 253, 252];
const STEP = 110; // ms between frames; slow enough to read as drifting grain

function noise() {
  const n = new Uint8Array(W * H);
  for (let i = 0; i < n.length; i++) n[i] = Math.random() * 256;
  return n;
}

export function DitherCanvas({ src }: { src: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  // Canvas animation is an external system, so this is a real effect.
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const fall = noise();
    const drift = noise();
    const out = ctx.createImageData(W, H);
    let tone: Uint8ClampedArray | null = null;
    let frame = 0;
    let last = 0;
    let tick = 0;

    function draw(now: number) {
      frame = requestAnimationFrame(draw);
      if (!tone || now - last < STEP) return;
      last = now;
      tick++;
      const side = tick >> 1;
      for (let y = 0; y < H; y++) {
        const fy = (((y - tick) % H) + H) % H;
        for (let x = 0; x < W; x++) {
          const dx = (((x - side) % W) + W) % W;
          const threshold = (fall[fy * W + x] + drift[y * W + dx]) >> 1;
          const i = (y * W + x) * 4;
          const c = tone[i] > threshold ? LIGHT : DARK;
          out.data[i] = c[0];
          out.data[i + 1] = c[1];
          out.data[i + 2] = c[2];
          out.data[i + 3] = 255;
        }
      }
      ctx!.putImageData(out, 0, 0);
    }

    const img = new Image();
    img.onload = () => {
      const scratch = document.createElement("canvas");
      scratch.width = W;
      scratch.height = H;
      const sctx = scratch.getContext("2d");
      if (!sctx) return;
      sctx.drawImage(img, 0, 0, W, H);
      tone = sctx.getImageData(0, 0, W, H).data;
      frame = requestAnimationFrame(draw);
    };
    img.src = src;

    return () => {
      img.onload = null;
      cancelAnimationFrame(frame);
    };
  }, [src]);

  return <canvas ref={ref} className="dither" width={W} height={H} aria-hidden="true" />;
}
