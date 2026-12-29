import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "PortalMe: your portal is open";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public", "portalme-logo.png"));
  const src = `data:image/png;base64,${logo.toString("base64")}`;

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
          background: "#ffffff",
          color: "#0f0f1a",
        }}
      >
        <img src={src} alt="" width={200} height={200} />
        <div style={{ display: "flex", fontSize: 96, fontWeight: 700, marginTop: 24 }}>
          Your portal is open.
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#5b5b6b", marginTop: 16 }}>
          PortalMe: one workspace for your whole event business
        </div>
      </div>
    ),
    size,
  );
}
