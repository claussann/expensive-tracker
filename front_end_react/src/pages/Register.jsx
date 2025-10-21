import UserInput from '../components/UserInput.jsx'
import Button from '../components/Button.jsx'

import { createUser } from '../modules/createUser.jsx'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

import '../App.css'


function Register() {
    const navigate = useNavigate()
    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [email, setEmail] = useState('')
    const [dateOfBirth, setDateOfBirth] = useState('')
    const [showPassword, setShowPassword] = useState('password')

    const viewPassword = () => {
        if (showPassword === 'password') {
            setShowPassword('text')
        } else {
            setShowPassword('password')
        }
    }


    const register = () => {
        if (userName === '' || password === '' || firstName === '' || lastName === '' || email === '' || dateOfBirth === '') {
            alert('Please fill in all the fields')
            return
        }
        createUser({ userName, password, firstName, lastName, email, dateOfBirth })
        navigate('/login')
    }

    return (
        <div className="login_register_container">
            <div>
                <h1 style={{ textAlign: 'center' }}>Sign Up</h1>
            </div>
            <div>
                <UserInput onChange={(e) => setUserName(e.target.value)} value={userName} type="text" placeholder="Insert UserName" />
            </div>
            <div>
                <UserInput onChange={(e) => setPassword(e.target.value)} value={password} type={showPassword} placeholder="Insert Password" />
            </div>
            <div>
                <UserInput onChange={(e) => setFirstName(e.target.value)} value={firstName} type="text" placeholder="Insert First Name" />
            </div>
            <div>
                <UserInput onChange={(e) => setLastName(e.target.value)} value={lastName} type="text" placeholder="Insert Last Name" />
            </div>
            <div>
                <UserInput onChange={(e) => setEmail(e.target.value)} value={email} type="email" placeholder="Insert Email" />
            </div>
            <div>
                <UserInput onChange={(e) => setDateOfBirth(e.target.value)} value={dateOfBirth} type="date" placeholder="Insert Date Of Birth" />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Button text="Sign Up" onClick={register} /><Button onClick={viewPassword} text="👁️ show password" />
            </div>
        </div>
    )
}

export default Register