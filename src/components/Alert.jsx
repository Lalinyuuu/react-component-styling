// Start coding here
import { css } from "@emotion/react";

import Error from "../assets/icon/Error.png";
import Warning from "../assets/icon/Warning.png";
import Info from "../assets/icon/Info.png";
import Success from "../assets/icon/Success.png";

function Alert(props) {
    
  let bgColor = "#F9EBC8";
  let AlertIcon = Info;

  if (props.severity === "error") {
    bgColor = "#F9C8C8";
    AlertIcon = Error;
  } else if (props.severity === "warning") {
    bgColor = "#F9D9C8";
    AlertIcon = Warning;
  } else if (props.severity === "success") {
    bgColor = "#CEF7CD";
    AlertIcon = Success;
  }

  return (
    <div
      css={css`
        margin: 10px;
        display: flex;
        align-items: center;
        justify-content: start;
        padding-left: 20px;
        width: 650px;
        height: 76px;
        font-family: "Kanit", sans-serif;
        font-weight: 700;
        font-size: 20px;
        color: #444444;
        border-radius: 10px;
        background-color: ${bgColor};
      `}
    >
      <div
        css={css`
          margin-right: 20px;
        `}
      >
        {props.message}
      </div>
    </div>
  );
}

export default Alert;
