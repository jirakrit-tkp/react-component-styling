// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Button(props) {
    let text = undefined;
    let color = undefined;
    switch (props.buttonClass) {
        case "primary":
            text = "Primary";
            color = "#074EE8";
            break;
        case "secondary":
            text = "Secondary";
            color = "#07A4E8";
            break;
        default :
            text = "Error";
            color = "#DE5753";
    }
    return (
        <button
        css={css`
            width: 171.19px;
            height: 50px;
            border-radius: 4px;
            padding-right: 16px;
            padding-left: 16px;
            gap: 8px;
            background-color: ${color};
            color: white;
        `}>
            {text}
        </button>
    )
}

export default Button