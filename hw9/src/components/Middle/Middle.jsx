import React, {useMemo} from 'react';
import Aside from "./Aside/Aside";

const Middle = ({posts, page, onOpenPost}) => {

    const aside = useMemo(() => {
        return (<Aside posts={posts} onOpenPost={onOpenPost}/>)
    }, [posts, onOpenPost])

    return (
        <div className="middle">
            {aside}
            <main>
                {page}
            </main>
        </div>
    );
};

export default Middle;