import { ImageResponse } from "next/og";

// Construct palette, mirrored from styles/_tokens.scss (Satori can't read CSS vars).
const CREAM = "#F2EEE3";
const INK = "#111111";
const INK_2 = "#555555";
const INDIGO = "#4847E9";
const YELLOW = "#F4C21B";
const ORANGE = "#E2502C";

// Satori needs TTF/OTF, so ask Google Fonts' CSS API without a browser UA
// (it then serves TTF). If the fetch fails we fall back to the default font
// rather than failing the whole image.
async function loadFont(weight: number, text: string) {
  try {
    const css = await (
      await fetch(
        `https://fonts.googleapis.com/css2?family=Familjen+Grotesk:wght@${weight}&text=${encodeURIComponent(text)}`,
      )
    ).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/);
    if (!src) return null;
    return await (await fetch(src[1])).arrayBuffer();
  } catch {
    return null;
  }
}

export async function GET(request: Request) {
  let url = new URL(request.url);
  let title = url.searchParams.get("title") || "Bolaji Olajide";
  let label = "bolaji.de";

  // Long titles drop a size so they stay within three lines.
  let fontSize = title.length > 70 ? 60 : title.length > 40 ? 72 : 88;

  let [bold, medium] = await Promise.all([
    loadFont(700, title),
    loadFont(500, label.toUpperCase()),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: "100%",
          height: "100%",
          padding: "72px 80px",
          backgroundColor: CREAM,
          color: INK,
          fontFamily: "Familjen Grotesk",
          position: "relative",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontSize: 26,
            fontWeight: 500,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: INK_2,
          }}
        >
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: INDIGO,
              marginRight: 18,
            }}
          />
          {label}
        </div>

        <div
          style={{
            display: "flex",
            maxWidth: 900,
            fontSize,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          {title}
        </div>

        <div style={{ display: "flex", height: 8, width: 160, backgroundColor: INK }} />

        {/* Bauhaus shape stack: circle, triangle, square */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            position: "absolute",
            right: 80,
            top: 72,
            bottom: 72,
            justifyContent: "space-between",
          }}
        >
          <div style={{ width: 120, height: 120, borderRadius: 999, backgroundColor: INDIGO }} />
          <svg width="128" height="112" viewBox="0 0 128 112">
            <polygon points="64,0 128,112 0,112" fill={YELLOW} />
          </svg>
          <div style={{ width: 120, height: 120, backgroundColor: ORANGE }} />
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        bold && { name: "Familjen Grotesk", data: bold, weight: 700 as const, style: "normal" as const },
        medium && { name: "Familjen Grotesk", data: medium, weight: 500 as const, style: "normal" as const },
      ].filter(Boolean) as any,
    },
  );
}
