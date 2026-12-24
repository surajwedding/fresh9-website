import { ImageResponse } from "next/og";

export const alt = "Fresh 9 — Healthy Breakfast Delivery in Guwahati";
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
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #14532d 0%, #15803d 55%, #65a30d 100%)",
          color: "white",
          fontFamily: "sans-serif",
          padding: "60px",
          textAlign: "center",
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 4, opacity: 0.85, display: "flex" }}>
          FRESH BEFORE 9
        </div>
        <div style={{ fontSize: 150, fontWeight: 800, marginTop: 10, display: "flex" }}>
          Fresh 9
        </div>
        <div style={{ fontSize: 52, fontWeight: 700, marginTop: 8, display: "flex" }}>
          Healthy Breakfast Delivery in Guwahati
        </div>
        <div style={{ fontSize: 34, marginTop: 26, opacity: 0.92, display: "flex" }}>
          300g bowl + 200ml fresh juice · Delivered 7–9 AM · No refined sugar
        </div>
        <div
          style={{
            marginTop: 40,
            background: "white",
            color: "#166534",
            fontSize: 34,
            fontWeight: 700,
            padding: "16px 42px",
            borderRadius: 999,
            display: "flex",
          }}
        >
          Launching 1 March 2027 · ₹99 Trial
        </div>
      </div>
    ),
    { ...size }
  );
}
