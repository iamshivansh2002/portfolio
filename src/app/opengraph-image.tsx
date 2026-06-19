import { ImageResponse } from "next/og";
import { site } from "@/lib/data";

export const runtime = "edge";
export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#09090b",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: "#60a5fa",
            fontWeight: 600,
            marginBottom: 24,
          }}
        >
          {site.role}
        </div>
        <div
          style={{
            fontSize: 80,
            fontWeight: 700,
            lineHeight: 1.1,
            letterSpacing: "-0.03em",
          }}
        >
          {site.name}
        </div>
        <div
          style={{
            fontSize: 30,
            color: "#a1a1aa",
            marginTop: 28,
            maxWidth: 900,
            lineHeight: 1.4,
          }}
        >
          HTML · CSS · JavaScript · React · Node.js · Express · MongoDB
        </div>
      </div>
    ),
    { ...size },
  );
}
