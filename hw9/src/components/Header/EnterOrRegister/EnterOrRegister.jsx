import React from 'react';

const EnterOrRegister = ({user, setUser, setPage}) => {

    return (
        <div className="enter-or-register-box">
            {user
                ?
                <>
                    <span>{user.name} ({user.login})</span>
                    <a href="#" onClick={(event) => {
                        event.preventDefault()
                        setUser(null)
                    }}>
                        Logout
                    </a>
                </>
                :
                <>
                    <a href="" onClick={(event) => {
                        setPage('enter')
                        event.preventDefault()
                    }}>Enter</a>
                    <a href="">Register</a>
                </>
            }
        </div>
    );
};

export default EnterOrRegister;