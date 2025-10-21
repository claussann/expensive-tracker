export async function getExpenses(){
    try{
        const response = await fetch('http://localhost/backend_php_spese/getUserExpenses.php', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json'
            },
        })
            const data = await response.json()
            if(data.status === 'success') {
                return data
            }
    } catch (error) {
        console.log(error)
    }
}