import React from "react";

// A thumbnail-sized figure for the "score collapses under honest evaluation"
// result. Monochrome on purpose: the height difference is the whole message,
// so it stays legible at 128px where a full matplotlib figure does not.

const W = 128;
const H = 86;
const BASE = 64;
const TOP = 16;
const BAR = 24;

const MiniCollapse = ({ from, to, fromLabel, toLabel }) => {
  const h = (v) => Math.max((v / 1) * (BASE - TOP), 2);
  const fmt = (v) => v.toFixed(2).replace(/^0\./, ".");

  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" height="100%" aria-hidden>
      <text
        x={34}
        y={BASE - h(from) - 4}
        textAnchor="middle"
        className="fill-neutral-400 text-[8px] tabular-nums"
      >
        {fmt(from)}
      </text>
      <rect
        x={34 - BAR / 2}
        y={BASE - h(from)}
        width={BAR}
        height={h(from)}
        className="fill-neutral-800 dark:fill-neutral-200"
      />
      <text x={34} y={BASE + 11} textAnchor="middle" className="fill-neutral-400 text-[7px]">
        {fromLabel}
      </text>

      <text
        x={94}
        y={BASE - h(to) - 4}
        textAnchor="middle"
        className="fill-neutral-400 text-[8px] tabular-nums"
      >
        {fmt(to)}
      </text>
      <rect
        x={94 - BAR / 2}
        y={BASE - h(to)}
        width={BAR}
        height={h(to)}
        className="fill-neutral-800 dark:fill-neutral-200"
      />
      <text x={94} y={BASE + 11} textAnchor="middle" className="fill-neutral-400 text-[7px]">
        {toLabel}
      </text>

      <line
        x1={10}
        x2={W - 10}
        y1={BASE}
        y2={BASE}
        className="stroke-neutral-300 dark:stroke-neutral-700"
        strokeWidth="1"
      />
    </svg>
  );
};

export default MiniCollapse;
