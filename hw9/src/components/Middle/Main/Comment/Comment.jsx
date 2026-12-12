import React from 'react';

const Comment = ({comment}) => {
    return (
        <div className="comment">
            <div className="comment-information">
                {comment.user.name}
            </div>
            <div className="comment-text">
                {comment.text}
            </div>
        </div>
    );
};

export default Comment;
