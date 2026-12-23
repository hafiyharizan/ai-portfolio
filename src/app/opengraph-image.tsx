import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Hafiy Harizan — Senior Software Engineer at IMDEX";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const portrait = await readFile(join(process.cwd(), "src/app/og-portrait.jpg"), "base64");

  return new ImageResponse(
    (
      <div style={{ display: "flex", width: "100%", height: "100%", background: "#070709", color: "#ededf0" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: 696, padding: "0 72px" }}>
          <div style={{ display: "flex", fontSize: 76, fontWeight: 600, letterSpacing: "-0.035em", lineHeight: 1.05 }}>
            Hafiy Harizan
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 36, color: "#ff7a5c" }}>Senior Software Engineer</div>
          <div style={{ display: "flex", marginTop: 28, fontSize: 27, lineHeight: 1.45, color: "#a6a6ae" }}>
            Data Mesh Platform at IMDEX. Data platforms, ETL pipelines and backend services.
          </div>
          <div style={{ display: "flex", marginTop: 44, fontSize: 24, color: "#ededf0" }}>hafiy.dev · Perth, Australia</div>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${portrait}`} width={504} height={630} alt="" />
      </div>
    ),
    size,
  );
}
