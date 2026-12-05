import React, {useState} from 'react';
import Article from "../Article/Article";

const Post = ({post, user, createComment}) => {
    const comments = post.comments || []
    const [text, setText] = useState('')

    const handleSubmit = (event) => {
        event.preventDefault()

        const commentText = text.trim()
        if (!commentText)
            return

        createComment(post.id, commentText)
        setText('')
    }

    return (
        <div>
            <Article post={post}/>

            <div className="comments">
                <h2>Comments</h2>

                {comments.length === 0
                    ? <div>No comments</div>
                    : comments.map((comment, index) =>
                        <div className="comment" key={comment.id || index}>
                            <div className="comment-information">
                                {comment.user?.name || comment.author?.name || comment.author || 'Unknown'}
                            </div>
                            <div className="comment-text">
                                {comment.text}
                            </div>
                        </div>
                    )
                }

                {user && (
                    <form className="comment-form" onSubmit={handleSubmit}>
                        <div className="comment-form-header">
                            Your comment
                        </div>

                        <div className="comment-form-field">
                            <textarea
                                value={text}
                                onChange={(event) => setText(event.target.value)}
                                placeholder="Write your comment..."
                            />
                        </div>

                        <button type="submit">Add comment</button>
                    </form>
                )}
            </div>
        </div>
    );
};

export default Post;