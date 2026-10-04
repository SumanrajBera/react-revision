import React from 'react'

const Post = ({ title, body, id }) => {
    return (
        <div style={{ border: "1px solid", margin: "1rem" }}>
            <h3>{id}</h3>
            <h4>{title}</h4>
            <p style={{fontSize: "1rem"}}>{body}</p>
        </div>
    )
}

export default Post