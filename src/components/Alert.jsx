// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";
import IconError from "/images/icons/error.svg"
import IconWarning from "/images/icons/warning.svg"
import IconInfo from "/images/icons/info.svg"
import IconSuccess from "/images/icons/success.svg"

function Alert({ variant = "info", text }) {
    const variants = {
        error: { bgcolor: "#F9C8C8", icon: IconError, alt: text },
        warning: { bgcolor: "#F9D9C8", icon: IconWarning, alt: text },
        info: { bgcolor: "#F9EBC8", icon: IconInfo, alt: text },
        success: { bgcolor: "#CEF7CD", icon: IconSuccess, alt: text },
    };

    const textcolor = "#444444";

    const {bgcolor,icon} = variants[variant] || variants.info;
    console.log(bgcolor);
    return (
        <button
            css={css`
                display: flex;
                justify-content: left;
                align-items: center;
                width: 650px;
                height: 76px;
                margin: 31px;
                color: ${textcolor};
                background-color: ${bgcolor};
                border-radius: 10px;
                font-family: Kanit, sans-serif;
                font-weight: 700;
                font-size: 20px;
                gap: 15px;
            `}
        >
            <img src={icon} alt={text} width={24} height={24} />
            <div>{text}</div>
        </button>
    )
}

export default Alert;

//Done