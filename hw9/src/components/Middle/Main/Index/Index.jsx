import React from 'react';
import Article from "../Article/Article";

const Index = ({posts}) => {
    const sortedPosts = [...posts].sort((a, b) => b.id - a.id)

    return (
        <div>
            {sortedPosts.map((post) =>
                <Article key={post.id} post={post}/>
            )}
        </div>
    );
};

export default Index;