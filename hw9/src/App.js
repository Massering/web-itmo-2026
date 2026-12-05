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

function App({users: usersData, postsData}) {

    const [user, setUser] = useState(null)
    const [page, setPage] = useState('index')
    const [users, setUsers] = useState(usersData)
    const [posts, setPosts] = useState(postsData)

    const createPost = useCallback((post) => {
        setPosts((posts) => {
            const maxId = Math.max(...posts.map((post) => post.id)) + 1
            return [...posts, {...post, id: maxId, comments: []}]
        })
    }, [])

    const createUser = useCallback((newUser) => {
        setUsers((users) => {
            const maxId = Math.max(...users.map((user) => user.id), 0) + 1
            return [...users, {...newUser, id: maxId}]
        })
    }, [])

    const getPage = useCallback((page) => {
        switch (page) {
            case 'index':
                return (<Index posts={posts}/>)
            case 'enter':
                return (<Enter users={users} setUser={setUser} setPage={setPage}/>)
            case 'register':
                return (<Register users={users} createUser={createUser} setPage={setPage}/>)
            case 'writePost':
                return (<WritePost createPost={createPost} setPage={setPage}/>)
            case 'users':
                return (<User users={users}/>)
        }
    }, [users, posts, createPost, createUser])

    return (
        <div className="App">
            <Header setUser={setUser} setPage={setPage} user={user}/>
            <Middle
                posts={posts}
                page={getPage(page)}
            />
            <Footer usersCount={users.length} postsCount={posts.length}/>
        </div>
    );
}

export default App;
