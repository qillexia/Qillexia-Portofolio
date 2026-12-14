import { ImageResponse } from "next/og";

export const alt = "Muhammad Haqil Abdillah — Mobile & Frontend Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          backgroundColor: "#ffffff",
          color: "#0a0a0a",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          border: "16px solid #0a0a0a",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            width: "100%",
          }}
        >
          <div
            style={{
              backgroundColor: "#0a0a0a",
              color: "#ffffff",
              padding: "8px 16px",
              fontSize: 18,
              fontWeight: 600,
              letterSpacing: "0.2em",
              display: "flex",
            }}
          >
            PORTFOLIO
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#737373",
              letterSpacing: "0.18em",
              display: "flex",
            }}
          >
            2026
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
          }}
        >
          <div
            style={{
              fontSize: 68,
              fontWeight: 700,
              letterSpacing: "-0.03em",
              lineHeight: 1.08,
              color: "#0a0a0a",
              display: "flex",
            }}
          >
            Muhammad Haqil Abdillah
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 400,
              color: "#525252",
              letterSpacing: "-0.01em",
              display: "flex",
            }}
          >
            Mobile & Frontend Developer
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid #e5e5e5",
            paddingTop: "28px",
            width: "100%",
          }}
        >
          <div
            style={{
              fontSize: 22,
              color: "#525252",
              display: "flex",
            }}
          >
            Flutter · Dart · Kotlin · React · Next.js
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#737373",
              letterSpacing: "0.08em",
              display: "flex",
            }}
          >
            Kuningan, Indonesia
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    },
  );
}
