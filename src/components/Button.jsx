// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

function Button({ primary, secondary, text = "Large" }) {
  const bgcolor = primary || secondary || "#dddddd";
  return (
    <button
      css={css`
        width: 171.19px;
        height: 50px;
        padding: 16px;
        margin: 8px;
        background-color: ${bgcolor};
        font-size: 16px;
        border-radius: 4px;
        color: white;
        border: none;
        cursor: pointer;
      `}
    >
      {text}
    </button>
  );
}

export default Button;

//Done