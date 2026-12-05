import React, {useRef, useState} from 'react';

const Register = ({users, createUser, setPage}) => {

    const loginInputRef = useRef(null)
    const nameInputRef = useRef(null)
    const [error, setError] = useState(null)

    const handleSubmit = (event) => {
        event.preventDefault()

        const login = loginInputRef.current.value
        const name = nameInputRef.current.value.trim()

        if (!/^[a-z]{3,16}$/.test(login)) {
            setError('длина от 3 до 16 символов, только строчные латинские буквы')
            return
        }

        if (users.some((user) => user.login === login)) {
            setError('уникальность')
            return
        }

        if (name.length < 1 || name.length > 32) {
            setError('длина от 1 до 32 символов')
            return
        }

        createUser({
            login: login,
            name: name
        })

        setPage('enter')
    }

    return (
        <div className="enter form-box">
            <div className="header">Register</div>
            <div className="body">
                <form method="" action="" onSubmit={handleSubmit}>
                    <input type="hidden" name="action" value="register"/>

                    <div className="field">
                        <div className="name">
                            <label htmlFor="login">Login</label>
                        </div>
                        <div className="value">
                            <input
                                autoFocus
                                id="login"
                                name="login"
                                ref={loginInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>

                    <div className="field">
                        <div className="name">
                            <label htmlFor="name">Name</label>
                        </div>
                        <div className="value">
                            <input
                                id="name"
                                name="name"
                                ref={nameInputRef}
                                onChange={() => setError(null)}
                            />
                        </div>
                    </div>

                    {error
                        ? <div className="error">{error}</div>
                        : null
                    }

                    <div className="button-field">
                        <input type="submit" value="Register"/>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
