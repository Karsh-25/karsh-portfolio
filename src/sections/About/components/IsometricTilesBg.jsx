import React, { useMemo } from "react";

/*
  Isometric 3D coloured tile & cube border mosaic matched to the reference:
  - Vibrant pop-art top faces with mid-tone left faces and deep dark right-side
    shadow faces, creating bold 3D depth matching the reference artwork.
  - Keeps the left writing block completely clear.
*/

const PALETTE = [
  { top: "#1a8cff", left: "#0f5ec4", right: "#0d1626" }, // electric blue
  { top: "#ff54a4", left: "#cc2b78", right: "#1c1020" }, // hot pink
  { top: "#7ce835", left: "#4da818", right: "#121f14" }, // bright lime green
  { top: "#ff8a1f", left: "#d65e08", right: "#24150d" }, // vivid orange
  { top: "#ffe029", left: "#d9b00b", right: "#241e0c" }, // bright yellow
  { top: "#ff3b3b", left: "#c91e1e", right: "#240f12" }, // punchy red
];

const CELL_W = 84;
const CELL_H = 46;
const TILE_SCALE = 0.84;
const ORIGIN_X = 720;
const ORIGIN_Y = -380;

function hash(u, v) {
  let n = u * 374761393 + v * 668265263;
  n = (n ^ (n >> 13)) * 1274126177;
  return ((n ^ (n >> 16)) >>> 0) % 1000;
}

function buildTiles() {
  const filled = [];
  const outlines = [];

  for (let u = -10; u <= 32; u++) {
    for (let v = -14; v <= 28; v++) {
      const cx = ORIGIN_X + (u - v) * (CELL_W / 2);
      const cy = ORIGIN_Y + (u + v) * (CELL_H / 2);

      if (cx < -90 || cx > 1530 || cy < -80 || cy > 940) continue;

      // Keep the left writing block completely clear
      const inCopyClearZone = cx > 155 && cx < 765 && cy > 125 && cy < 745;
      if (inCopyClearZone) continue;

      const h = hash(u, v);

      const inTopBand = cy < 118;
      const inTopRight = cx > 1030 && cy < 310 && cx - cy * 0.95 > 860;
      const inLeftEdge = cx < 115 && cy > 140 && cy < 560;
      const inBottomLeft = cx < 350 && cy > 560 && cy - cx * 0.78 > 490;
      const inBottomRight = cy > 360 && cx + cy * 1.18 > 1490;
      const inBottomEdge = cy > 760 && cx > 360;

      const inColorZone =
        inTopBand || inTopRight || inLeftEdge || inBottomLeft || inBottomRight || inBottomEdge;

      if (inColorZone) {
        const isGap = h % 6 === 0 && cy > 40 && cy < 810;
        if (isGap) {
          outlines.push({ key: `o-${u}-${v}`, cx, cy });
          continue;
        }

        const color = PALETTE[h % PALETTE.length];
        const isTallCube = h % 11 === 0 && cy > 45 && cy < 760;
        const depth = isTallCube ? 40 : 12 + (h % 3) * 3;

        filled.push({
          key: `t-${u}-${v}`,
          cx,
          cy,
          depth,
          color,
          sortY: cy,
        });
      } else if (
        h % 2 === 0 &&
        (cy < 190 || cy > 670 || cx < 150 || cx > 1250)
      ) {
        outlines.push({ key: `o-${u}-${v}`, cx, cy });
      }
    }
  }

  filled.sort((a, b) => a.sortY - b.sortY);
  return { filled, outlines };
}

export default function IsometricTilesBg() {
  const { filled, outlines } = useMemo(() => buildTiles(), []);
  const hw = (CELL_W / 2) * TILE_SCALE;
  const hh = (CELL_H / 2) * TILE_SCALE;

  return (
    <svg
      className="about-iso-bg"
      viewBox="0 0 1440 860"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g className="about-iso-outlines">
        {outlines.map(({ key, cx, cy }) => (
          <polygon
            key={key}
            points={`${cx},${cy - hh} ${cx + hw},${cy} ${cx},${cy + hh} ${cx - hw},${cy}`}
          />
        ))}
      </g>

      <g>
        {filled.map(({ key, cx, cy, depth, color }) => {
          const topY = cy - depth;
          return (
            <g key={key}>
              <polygon
                points={`${cx - hw},${topY} ${cx},${topY + hh} ${cx},${cy + hh} ${cx - hw},${cy}`}
                fill={color.left}
                stroke="#090b10"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <polygon
                points={`${cx + hw},${topY} ${cx},${topY + hh} ${cx},${cy + hh} ${cx + hw},${cy}`}
                fill={color.right}
                stroke="#090b10"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
              <polygon
                points={`${cx},${topY - hh} ${cx + hw},${topY} ${cx},${topY + hh} ${cx - hw},${topY}`}
                fill={color.top}
                stroke="#090b10"
                strokeWidth="2.1"
                strokeLinejoin="round"
              />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
