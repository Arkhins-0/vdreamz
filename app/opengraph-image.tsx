import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

// The picture shown when the site's link is shared (WhatsApp, Facebook, X, LinkedIn): 1200 x 630.
export const alt = "VDreamz Caters: Taste the difference. Catering in Koyambedu, Chennai.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const red = "#B8322A";
const gold = "#C9A14A";
const ink = "#221A17";
const muted = "#6F625B";
const bg = "#FAF6EE";

const kicker = "CATERING · KOYAMBEDU, CHENNAI";
const occasions = "Weddings · Receptions · Birthdays · Corporate events";
const phone = `WhatsApp or call ${site.phoneDisplay}`;
const web = "vdreamzcaters.com";

/** A Google font, only the letters needed, as the bytes the image renderer wants. Null if it can't be fetched. */
async function googleFont(family: string, text: string): Promise<ArrayBuffer | null> {
  try {
    const css = await (
      await fetch(`https://fonts.googleapis.com/css2?family=${family}&text=${encodeURIComponent(text)}`)
    ).text();
    const url = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    return url ? await (await fetch(url)).arrayBuffer() : null;
  } catch {
    return null;
  }
}

async function dataUrl(file: string, type: string) {
  const bytes = await readFile(join(process.cwd(), "public", file));
  return `data:${type};base64,${bytes.toString("base64")}`;
}

export default async function OpengraphImage() {
  const [photo, mascot, wordmark, serif, serifItalic, sans, sansBold] = await Promise.all([
    dataUrl("photos/lunch-leaf.jpg", "image/jpeg"),
    dataUrl("mascot.png", "image/png"),
    dataUrl("wordmark.png", "image/png"),
    googleFont("Fraunces:wght@400", "Taste the"),
    googleFont("Fraunces:ital,wght@1,400", "difference."),
    googleFont("Instrument+Sans:wght@400", occasions + web),
    googleFont("Instrument+Sans:wght@600", kicker + phone),
  ]);

  const fonts = [
    serif && { name: "Fraunces", data: serif, style: "normal" as const, weight: 400 as const },
    serifItalic && { name: "Fraunces", data: serifItalic, style: "italic" as const, weight: 400 as const },
    sans && { name: "Instrument Sans", data: sans, style: "normal" as const, weight: 400 as const },
    sansBold && { name: "Instrument Sans", data: sansBold, style: "normal" as const, weight: 600 as const },
  ].filter((f): f is NonNullable<typeof f> => Boolean(f));

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: bg, position: "relative" }}>
        {/* left: the words */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: 700,
            padding: "56px 0 64px 72px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <img src={mascot} width={84} height={60} alt="" />
            <img src={wordmark} width={128} height={58} alt="" />
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div
              style={{
                display: "flex",
                fontFamily: "Instrument Sans",
                fontWeight: 600,
                fontSize: 20,
                letterSpacing: 4,
                color: gold,
              }}
            >
              {kicker}
            </div>
            <div
              style={{
                display: "flex",
                marginTop: 18,
                fontFamily: "Fraunces",
                fontSize: 104,
                lineHeight: 1,
                letterSpacing: -2,
                color: ink,
              }}
            >
              Taste the
            </div>
            <div
              style={{
                display: "flex",
                fontFamily: "Fraunces",
                fontStyle: "italic",
                fontSize: 104,
                lineHeight: 1.08,
                letterSpacing: -2,
                color: red,
              }}
            >
              difference.
            </div>
            <div style={{ display: "flex", marginTop: 22, fontFamily: "Instrument Sans", fontSize: 25, color: muted }}>
              {occasions}
            </div>
          </div>

          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div
              style={{
                display: "flex",
                padding: "14px 26px",
                borderRadius: 999,
                background: red,
                color: "#fff",
                fontFamily: "Instrument Sans",
                fontWeight: 600,
                fontSize: 23,
              }}
            >
              {phone}
            </div>
            <div style={{ display: "flex", fontFamily: "Instrument Sans", fontSize: 22, color: muted }}>{web}</div>
          </div>
        </div>

        {/* right: the leaf, in the same arch as the site */}
        <div
          style={{
            display: "flex",
            marginTop: 40,
            width: 420,
            height: 536,
            borderRadius: "210px 210px 10px 10px",
            overflow: "hidden",
          }}
        >
          <img src={photo} width={420} height={536} style={{ objectFit: "cover" }} alt="" />
        </div>

        {/* the letterhead's band: gold, then red */}
        <div style={{ display: "flex", position: "absolute", left: 0, right: 0, bottom: 0, height: 10 }}>
          <div style={{ display: "flex", width: "38%", background: gold }} />
          <div style={{ display: "flex", flex: 1, background: red }} />
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
