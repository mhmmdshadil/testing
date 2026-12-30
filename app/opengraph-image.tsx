import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name}: ${profile.headline.join(" ")}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#fafaf8", color: "#171717" }}>
        <div style={{ display: "flex", fontSize: 34 }}>
          {profile.shortName}
          <span style={{ color: "#2f5cf2" }}>.</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 76, letterSpacing: -3, lineHeight: 1.1 }}>
          <span>{profile.headline[0]}</span>
          <span style={{ color: "#9a9a96" }}>{profile.headline[1]}</span>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#696966" }}>{profile.name}</div>
      </div>
    ),
    size,
  );
}
