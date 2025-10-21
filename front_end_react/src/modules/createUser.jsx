
export async function createUser({ userName, password, firstName, lastName, email, dateOfBirth }) {   
    try{
        const response = await fetch('http://localhost/backend_php_spese/insertUser.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                userName: userName,
                password: password,
                firstName: firstName,
                lastName: lastName,
                email: email,
                dateOfBirth: dateOfBirth
            })
        })
        const data = await response.json()
        console.log(data)
        if(data.status === 'success') {
            alert('User created successfully!')
            return data
        } else {
            alert(data.message)
        }
    } catch (error) {
        console.log(error)
    }
    }