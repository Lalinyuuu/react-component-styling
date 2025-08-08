/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";


import infoIcon from "../assets/alert-circle.svg";
import warningIcon from "../assets/alert-triangle.svg";
import successIcon from "../assets/check-circle.svg";
import errorIcon from "../assets/frown.svg";

const map = {
  error:   { bg: "#F8D7DA", color: "#7D2125", icon: errorIcon },
  warning: { bg: "#FCE8D4", color: "#7A5B0A", icon: warningIcon },
  info:    { bg: "#FFF3CD", color: "#4A4A00", icon: infoIcon },
  success: { bg: "#D4EDDA", color: "#155724", icon: successIcon },
};

export default function Alert({ type = "info", message }) {
  const { bg, color, icon } = map[type] ?? map.info;

  return (
    <div
  css={css`
    width: 650px;               
    box-sizing: border-box;  
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 18px 22px;
    border-radius: 16px;
    background: ${bg};
    color: ${color};
    font-weight: 700;
    font-size: 20px;          
    line-height: 100%;
  `}
>
      <img src={icon} alt={`${type} icon`} width="24" height="24" />
      <span>{message}</span>
    </div>
  );
}