import React from 'react';
import Article from "../Article/Article";

const Post = ({post}) => {
    const comments = post.comments || []

    return (
        <div>
            <Article post={post}/>

            <div className="comments">
                <h2>Comments</h2>

                {comments.length === 0
                    ? <div>No comments</div>
                    : comments.map((comment, index) =>
                        <div className="comment" key={comment.id || index}>
                            <div className="information">
                                {comment.user?.name || comment.author?.name || comment.author || 'Unknown'}
                            </div>
                            <div className="body" style={{whiteSpace: 'pre-wrap'}}>
                                {comment.text}
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    );
};

export default Post;