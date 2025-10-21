export const loginUser = async (userName, password) => {
        try {
            // chiamata all'API per verificare il login dal backend
            const call = await fetch('http://localhost/backend_php_spese/loginUser.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    userName: userName,
                    password: password
                })
            })

            const response = await call.json()
            console.log(response)

            if (response.success) {
                alert('Login successful!')
                sessionStorage.setItem('token', response.token)
                window.location.href = '/user'
            } else {
                alert(response.message)
            }
        } catch (error) {
            alert(error.message)
        }
    }