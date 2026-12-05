import React from 'react';

const Article = ({post}) => {
    const commentsCount = post.comments ? post.comments.length : 0

    return (
        <article>
            <div className="title">
                {post.title}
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