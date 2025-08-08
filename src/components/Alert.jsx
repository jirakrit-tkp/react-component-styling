// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';
import successIcon from "../assets/successIcon.svg";
import infoIcon from "../assets/infoIcon.svg";
import warningIcon from "../assets/warningIcon.svg";
import errorIcon from "../assets/errorIcon.svg";

function Alert(props) {
    let color = undefined;
    let icon = undefined;
    let text = undefined;
    switch (props.case) {
        case "error":
            color = "#F9C8C8";
            icon = errorIcon;
            text = "This is error alert box";
            break;
        case "warning":
            color = "#F9D9C8";
            icon = warningIcon;
            text = "This is warning alert box";
            break;
        case "info":
            color = "#F9EBC8";
            icon = infoIcon;
            text = "This is info alert box";
            break;
        case "success":
            color = "#CEF7CD";
            icon = successIcon;
            text = "This is success alert box";
            break;
        default:
            color = "#F9C8C8";
            icon = errorIcon;
            text = "This is error alert box";
    }

    return (
        <div
        css={css`
            width: 650px;
            height: 76px;
            border-radius: 10px;
            background-color: ${color};
            display: flex;
            flex-direction: row;
            justify-content: start;
            align-items: center;
            gap: 15px;
            padding-left: 24px;
        `}>
            <img src={icon}/>
            <p css={css`color: #444444;`}>{text}</p>
        </div>
    )
}

export default Alert
