// Start coding here
/** @jsxImportSource @emotion/react */
import { css } from '@emotion/react';

function Alert(props) {
    return (
        <div
        css={css`
            width: 650px;
            height: 76px;
            border-radius: 10px;
            background-color: ${props.color};
            display: flex;
            flex-direction: row;
            justify-content: start;
            align-items: center;
            gap: 15px;
            padding-left: 24px
        `}>
            <img src={props.icon}/>
            <p css={css`color: #444444;`}>{props.text}</p>
        </div>
    )
}

export default Alert
