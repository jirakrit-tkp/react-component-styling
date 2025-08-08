// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Button(props) {
    return (
        <button
        css={css`
            width: 171.19px;
            height: 50px;
            border-radius: 4px;
            padding-right: 16px;
            padding-left: 16px;
            gap: 8px;
            background-color: ${props.color};
            color: white;
        `}>
            {props.text}
        </button>
    )
}

export default Button