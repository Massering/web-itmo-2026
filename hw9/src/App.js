import './App.css';
import Enter from "./components/Middle/Main/Enter/Enter";
import Register from "./components/Middle/Main/Register/Register";
import WritePost from "./components/Middle/Main/WritePost/WritePost";
import Index from "./components/Middle/Main/Index/Index";
import React, {useCallback, useState} from "react";
import Middle from "./components/Middle/Middle";
import Footer from "./components/Footer/Footer";
import Header from "./components/Header/Header";
import User from "./components/Middle/Main/User/User";
import Post from "./components/Middle/Main/Post/Post";

function App({users: usersData, postsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [selectedPostId, setSelectedPostId] = useState(null)
    const [users, setUsers] = useState(usersData)
    const [posts, setPosts] = useState(postsData)

    const openPost = useCallback((postId) => {
        setSelectedPostId(postId)
        setPage('post')
    }, [])

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(...posts.map((post) => post.id), 0) + 1
            return [...posts, {...post, id: maxId, comments: []}]
        })
    }, [])

    const createComment = useCallback((postId, text) => {
        setPosts((posts) => posts.map((post) => {
            if (post.id !== postId)
                return post

            const comments = post.comments || []
            const maxId = Math.max(...comments.map((comment) => comment.id), 0)

            return {
                ...post,
                comments: [
                    ...comments,
                    {
                        id: maxId + 1,
                        text,
                        user: {
                            id: user.id,
                            login: user.login,
                            name: user.name
                        }
                    }
                ]
            }
        }))
    }, [user])

    const createUser = useCallback((newUser) => {
        setUsers((users) => {
            const maxId = Math.max(...users.map((user) => user.id), 0) + 1
            return [...users, {...newUser, id: maxId}]
        })
    }, [])

    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index posts={posts} onOpenPost={openPost}/>)
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage}/>)
            case 'register':
                return (<Register users={users} createUser={createUser} setPage={setPage}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            case 'users':
                return (<User users={users}/>)
            case 'post': {
                const post = posts.find((post) => post.id === selectedPostId)
                return post
                    ? <Post key={post.id} post={post} user={user} createComment={createComment}/>
                    : <Index posts={posts} onOpenPost={openPost}/>
            }
        }
    }, [users, posts, selectedPostId, user, createPost, createUser, createComment, openPost])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                page={getPage(page)}
                onOpenPost={openPost}
            />
            <Footer usersCount={users.length} postsCount={posts.length}/>
        </div>
    );
}

export default App;
