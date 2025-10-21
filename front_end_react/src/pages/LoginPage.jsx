import UserInput from '../components/UserInput.jsx'
import Button from '../components/Button.jsx'

import { useState } from 'react'
import { loginUser } from '../modules/createLoginToken.jsx'

import '../App.css'

function LoginPage() {
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)

    const viewPassword = () => {
        setShowPassword(!showPassword)
    }

    return (
        <div className="login_register_container">
            <div>
                <h1 style={{ textAlign: 'center' }}>Sign In</h1>
            </div>
            <div>
                <UserInput onChange={(e) => setUserName(e.target.value)} value={userName} type="text" placeholder="UserName" />
            </div>
            <div>
                <UserInput onChange={(e) => setPassword(e.target.value)} value={password} type={showPassword ? "text" : "password"} placeholder="Password" />
            </div>
            <div style={{ textAlign: 'center' }}>
                <Button text="Login" onClick={() => loginUser(userName, password)} />
                <Button text="show password" onClick={viewPassword} />
            </div>
            <div style={{ textAlign: 'center' }}>
                <span style={{ fontSize: '13px' }}>If you don't have an account, you can sign up <a href="/register">here</a></span>
            </div>
        </div>
    )
}

export default LoginPage