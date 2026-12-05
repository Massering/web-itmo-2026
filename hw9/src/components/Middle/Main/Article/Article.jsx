import React from 'react';

const Article = ({post, onOpenPost}) => {
    const commentsCount = post.comments ? post.comments.length : 0

    return (
        <article>
            <div className="title">
                {onOpenPost
                    ? <a href="" onClick={(event) => {
                        event.preventDefault()
                        onOpenPost(post.id)
                    }}>{post.title}</a>
                    : post.title
                }
            </div>
            <div className="body" style={{whiteSpace: 'pre-wrap'}}>
                {post.text}
            </div>
            <div className="footer">
                Comments: {commentsCount}
            </div>
        </article>
    );
};

export default Article;