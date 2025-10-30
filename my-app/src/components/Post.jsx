import React from 'react'

const Post = ({onsubmit}) => {
    return (
        <div>

            <div style={{ display: 'flex', justifyContent: "end", paddingRight:"20px"}}>
                <button onClick={onsubmit} style={{ padding: '5px 30px', cursor:'pointer' }}>
                    Submit
                </button>
            </div>
        </div>
    )
}

export default Post
