import { ImageResponse } from "next/og";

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
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          background: "#0f172a",
          color: "white",
          padding: "80px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ color: "#a7f3d0", fontSize: 32, letterSpacing: 8 }}>
          CEDAR HILLS WARD
        </div>
        <div style={{ marginTop: 28, maxWidth: 900, fontSize: 82, fontWeight: 800, lineHeight: 1.05 }}>
          Sacrament Meeting Planner
        </div>
        <div style={{ marginTop: 32, maxWidth: 820, color: "#dbeafe", fontSize: 34, lineHeight: 1.35 }}>
          Plan hymns, speakers, prayers, and ward business in one protected workspace.
        </div>
      </div>
    ),
    size,
  );
}
