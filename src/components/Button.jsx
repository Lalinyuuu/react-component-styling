/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

const palette = {
  primary:   { bg: "#0B5FFF", color: "#FFFFFF" },
  secondary: { bg: "#06A7E7", color: "#FFFFFF" },
};

export default function Button({ children = "Large", variant = "primary" }) {
  const { bg, color } = palette[variant] ?? palette.primary;

  return (
    <button
      css={css`
        min-width: 220px;
        height: 56px;
        padding: 0 28px;
        border: none;
        border-radius: 12px;
        background: ${bg};
        color: ${color};
        font-size: 18px;
        font-weight: 700;
        letter-spacing: 0.2px;
        cursor: pointer;
        box-shadow: 0 2px 0 rgba(0, 0, 0, .18) inset;
        transition: opacity .15s ease, transform .05s ease;
        &:hover { opacity: .95; }
        &:active { transform: translateY(1px); }
      `}
    >
      {children}
    </button>
  );
}