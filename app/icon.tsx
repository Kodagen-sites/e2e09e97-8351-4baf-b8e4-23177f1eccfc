import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

const INITIAL = "D";
const BG = "#B3542D";
const FG = "#F5EDE3";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: BG,
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: FG,
          fontFamily: "serif",
          fontSize: 40,
          fontWeight: 500,
          letterSpacing: -1,
        }}
      >
        {INITIAL}
      </div>
    ),
    { ...size }
  );
}
