"use client";
import React, { useState } from "react";

// Horizontal grouped bar chart for the "score collapses under honest evaluation"
// results. Palette is the validated categorical pair, stepped separately for
// dark mode; identity is carried by the legend and direct labels, never colour alone.

const LEFT = 168; // label gutter
const RIGHT = 52; // room for the value label at the bar end
const WIDTH = 760;
const BAR = 15;
const BAR_GAP = 2; // surface gap between bars in a group
const GROUP_GAP = 16;
const TOP = 8;
const AXIS = 34;

const fmt = (v) => v.toFixed(v >= 1 ? 0 : 3).replace(/^0\./, ".");

const ResultChart = ({ config }) => {
  const [hover, setHover] = useState(null);
  const { categories, series, reference, max, valueLabel, title, subtitle } = config;

  const groupHeight = series.length * BAR + (series.length - 1) * BAR_GAP;
  const step = groupHeight + GROUP_GAP;
  const plotHeight = categories.length * step - GROUP_GAP;
  const height = TOP + plotHeight + AXIS;
  const plotWidth = WIDTH - LEFT - RIGHT;
  const x = (v) => LEFT + (v / max) * plotWidth;
  const ticks = [0, 0.25, 0.5, 0.75, 1].map((t) => t * max);

  return (
    <figure className="my-8">
      <figcaption className="mb-1">
        <span className="block text-base font-semibold text-black dark:text-white">
          {title}
        </span>
        <span className="mt-1 block text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
          {subtitle}
        </span>
      </figcaption>

      {/* Legend — always present for 2+ series */}
      {series.length > 1 && (
        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
          {series.map((s, i) => (
            <span key={i} className="inline-flex items-center gap-2 text-xs text-gray-600 dark:text-gray-400">
              <span
                className="h-2.5 w-2.5 rounded-sm dark:hidden"
                style={{ backgroundColor: s.light }}
              />
              <span
                className="hidden h-2.5 w-2.5 rounded-sm dark:block"
                style={{ backgroundColor: s.dark }}
              />
              {s.name}
            </span>
          ))}
        </div>
      )}

      <div className="relative mt-3">
        <svg
          viewBox={`0 0 ${WIDTH} ${height}`}
          width="100%"
          role="img"
          aria-label={`${title}. ${subtitle}`}
          className="overflow-visible"
        >
          {/* Gridlines — recessive */}
          {ticks.map((t, i) => (
            <line
              key={i}
              x1={x(t)}
              x2={x(t)}
              y1={TOP}
              y2={TOP + plotHeight}
              className="stroke-[#e1e0d9] dark:stroke-[#2c2c2a]"
              strokeWidth="1"
            />
          ))}

          {/* Reference line */}
          {reference && (
            <g>
              <line
                x1={x(reference.value)}
                x2={x(reference.value)}
                y1={TOP - 4}
                y2={TOP + plotHeight + 4}
                className="stroke-[#898781]"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <text
                x={x(reference.value) > LEFT + plotWidth * 0.7 ? WIDTH : x(reference.value)}
                y={TOP + plotHeight + 30}
                textAnchor={
                  x(reference.value) > LEFT + plotWidth * 0.7 ? "end" : "middle"
                }
                className="fill-[#898781] text-[10px]"
              >
                {reference.label}
              </text>
            </g>
          )}

          {/* Bars */}
          {categories.map((cat, ci) => {
            const gy = TOP + ci * step;
            return (
              <g key={ci}>
                <text
                  x={LEFT - 12}
                  y={gy + groupHeight / 2}
                  textAnchor="end"
                  dominantBaseline="middle"
                  className={`text-[11px] ${
                    cat.emphasis
                      ? "fill-black dark:fill-white font-semibold"
                      : "fill-[#52514e] dark:fill-[#c3c2b7]"
                  }`}
                >
                  {cat.label}
                </text>

                {cat.values.map((v, si) => {
                  const by = gy + si * (BAR + BAR_GAP);
                  const w = Math.max(x(v) - LEFT, 2);
                  const on = hover && hover.ci === ci && hover.si === si;
                  return (
                    <g key={si}>
                      <rect
                        x={LEFT}
                        y={by}
                        width={w}
                        height={BAR}
                        rx="4"
                        fill={series[si].light}
                        className="dark:hidden transition-opacity"
                        opacity={hover && !on ? 0.45 : 1}
                      />
                      <rect
                        x={LEFT}
                        y={by}
                        width={w}
                        height={BAR}
                        rx="4"
                        fill={series[si].dark}
                        className="hidden dark:block transition-opacity"
                        opacity={hover && !on ? 0.45 : 1}
                      />
                      {/* value label */}
                      <text
                        x={x(v) + 8}
                        y={by + BAR / 2}
                        dominantBaseline="middle"
                        className="fill-[#52514e] dark:fill-[#c3c2b7] text-[11px] tabular-nums"
                      >
                        {fmt(v)}
                      </text>
                      {/* hit target, larger than the mark */}
                      <rect
                        x={LEFT}
                        y={by - 2}
                        width={plotWidth}
                        height={BAR + 4}
                        fill="transparent"
                        onMouseMove={(e) => {
                          const box = e.currentTarget.ownerSVGElement.getBoundingClientRect();
                          setHover({
                            ci,
                            si,
                            label: cat.label,
                            name: series[si].name,
                            value: v,
                            px: e.clientX - box.left,
                            py: e.clientY - box.top,
                          });
                        }}
                        onMouseLeave={() => setHover(null)}
                      />
                    </g>
                  );
                })}
              </g>
            );
          })}

          {/* Baseline */}
          <line
            x1={LEFT}
            x2={LEFT}
            y1={TOP}
            y2={TOP + plotHeight}
            className="stroke-[#c3c2b7] dark:stroke-[#383835]"
            strokeWidth="1"
          />

          {/* Axis ticks */}
          {ticks.map((t, i) => (
            <text
              key={i}
              x={x(t)}
              y={TOP + plotHeight + 16}
              textAnchor="middle"
              className="fill-[#898781] text-[10px] tabular-nums"
            >
              {fmt(t)}
            </text>
          ))}
        </svg>

        {/* Tooltip */}
        {hover && (
          <div
            className="pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-[calc(100%+10px)] rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-[#1c1d22] px-3 py-2 shadow-lg text-xs whitespace-nowrap"
            style={{ left: hover.px, top: hover.py }}
          >
            <div className="font-semibold text-black dark:text-white">{hover.label}</div>
            <div className="mt-0.5 text-gray-600 dark:text-gray-400">
              {hover.name}: <span className="tabular-nums">{hover.value.toFixed(3)}</span>
            </div>
          </div>
        )}
      </div>

      {/* Table view — identity and values never depend on colour alone */}
      <details className="mt-4 group">
        <summary className="cursor-pointer text-xs text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400">
          View as table
        </summary>
        <div className="mt-3 overflow-x-auto">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="py-2 pr-4 text-left font-semibold text-gray-700 dark:text-gray-300">
                  {valueLabel}
                </th>
                {series.map((s, i) => (
                  <th
                    key={i}
                    className="py-2 pr-4 text-right font-semibold text-gray-700 dark:text-gray-300"
                  >
                    {s.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {categories.map((cat, ci) => (
                <tr key={ci} className="border-b border-gray-100 dark:border-gray-800">
                  <td className="py-2 pr-4 text-gray-700 dark:text-gray-300">{cat.label}</td>
                  {cat.values.map((v, si) => (
                    <td
                      key={si}
                      className="py-2 pr-4 text-right tabular-nums text-gray-700 dark:text-gray-300"
                    >
                      {v.toFixed(3)}
                    </td>
                  ))}
                </tr>
              ))}
              {reference && (
                <tr>
                  <td className="py-2 pr-4 text-gray-500 dark:text-gray-400">
                    {reference.label}
                  </td>
                  <td
                    colSpan={series.length}
                    className="py-2 pr-4 text-right tabular-nums text-gray-500 dark:text-gray-400"
                  >
                    {reference.value.toFixed(3)}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
};

export default ResultChart;
