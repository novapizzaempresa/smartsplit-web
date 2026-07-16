import { ImageResponse } from "next/og";

export const alt = "SmartSplit — Split expenses smarter.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#ffffff",
          padding: "72px",
          fontFamily: "ui-sans-serif, system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            fontSize: 28,
            fontWeight: 600,
            letterSpacing: "-0.03em",
            color: "#0a0a0a",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "#F59E0B",
            }}
          />
          SmartSplit
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 600,
              letterSpacing: "-0.05em",
              lineHeight: 1.05,
              color: "#0a0a0a",
              maxWidth: 900,
            }}
          >
            Split expenses smarter.
          </div>
          <div
            style={{
              fontSize: 28,
              color: "#737373",
              maxWidth: 700,
              lineHeight: 1.4,
            }}
          >
            Groups, receipts and Splitty AI — without the spreadsheet chaos.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            fontSize: 20,
            color: "#F59E0B",
            fontWeight: 500,
          }}
        >
          smartsplit.es
        </div>
      </div>
    ),
    { ...size },
  );
}
