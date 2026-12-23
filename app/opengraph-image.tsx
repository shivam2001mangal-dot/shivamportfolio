import { ImageResponse } from "next/og";
import { person } from "@/lib/content";

export const alt = "Shivam Mangal: your supply chain is missing a link. Operations and supply chain, IMT Ghaziabad.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const HEADLINE = "Your supply chain is missing a link.";
const LINE = "Operations and supply chain, IMT Ghaziabad";

/** The site's own lettering, fetched while the site is being built. */
async function archivo(weight: number, width: number) {
  const text = encodeURIComponent(HEADLINE + LINE + person.name);
  const css = await fetch(`https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@${width},${weight}&text=${text}`).then((r) => r.text());
  const url = css.match(/src: url\((.+?)\) format\('truetype'\)/)?.[1];
  if (!url) throw new Error("Archivo could not be loaded for the share image");
  return fetch(url).then((r) => r.arrayBuffer());
}

const PLATE =
  "M0 -46a46 46 0 0 1 37 18.600c17 13 49 13 66 0a46 46 0 1 1 0 54.800c-17 -13 -49 -13 -66 0a46 46 0 1 1 -37 -73.400zM0 -17a17 17 0 1 0 0 34a17 17 0 0 0 0 -34zM140 -17a17 17 0 1 0 0 34a17 17 0 0 0 0 -34z";

export default async function Image() {
  const [heavy, regular] = await Promise.all([archivo(750, 112), archivo(500, 100)]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0c1418", color: "#f2f4f5", padding: "64px 72px 60px", fontFamily: "Archivo" }}>
        <div style={{ display: "flex", fontSize: 100, lineHeight: 1, letterSpacing: -2, fontWeight: 700, maxWidth: 1050 }}>{HEADLINE}</div>
        {/* Steel links run off both edges; the orange one sits in the gap, not yet joined */}
        <svg width="1200" height="150" viewBox="0 0 1200 150" style={{ marginLeft: -72 }}>
          {[-90, 50, 190, 330, 750, 890, 1030, 1170].map((x) => (
            <path key={x} d={PLATE} transform={`translate(${x} 75)`} fill="#71828a" stroke="#0c1418" strokeWidth="4" fillRule="evenodd" />
          ))}
          <path d={PLATE} transform="translate(541 62) rotate(-14 70 0)" fill="#ff4316" fillRule="evenodd" />
        </svg>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700 }}>{person.name}</div>
          <div style={{ display: "flex", fontSize: 30, fontWeight: 400 }}>{LINE}</div>
        </div>
      </div>
    ),
    { ...size, fonts: [{ name: "Archivo", data: heavy, weight: 700 }, { name: "Archivo", data: regular, weight: 400 }] },
  );
}
