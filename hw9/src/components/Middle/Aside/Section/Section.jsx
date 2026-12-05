import React from 'react';

const Section = ({post, onOpenPost}) => {
    const handleClick = (event) => {
        event.preventDefault()
        onOpenPost(post.id)
    }

    return (
        <section>
            <div className="header">
                <a href="" onClick={handleClick}>{post.title}</a>
            </div>
            <div className="body" style={{whiteSpace: 'pre-wrap'}}>
                {post.text}
            </div>
            <div className="footer">
                <a href="" onClick={handleClick}>View all</a>
            </div>
        </section>
    );
};

export default Section;