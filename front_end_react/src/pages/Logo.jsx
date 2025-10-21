import { useEffect, useState } from 'react'

import '../App.css'
function Logo() {
    const [loading, setLoading] = useState(5);
    useEffect(() => {
        if (loading === 0) {
            window.location.href = "/login";
        }
        const interval = setInterval(() => {
            setLoading(prevLoading => prevLoading - 1);
        }, 1000);
        return () => clearInterval(interval);

    }, [loading]);
    return (
        <>
            <div className='container_logo'>
                <div className='loader'></div>
                <h1 className='title'>Expense Tracker</h1>
                <p>Please Wait...{loading}</p>
                <div className='loader'></div>
            </div>
            <div className='container_logo'>
                <img id='img_logo' src='logo.png' alt='logo' />
            </div>
        </>
    )
}

export default Logo