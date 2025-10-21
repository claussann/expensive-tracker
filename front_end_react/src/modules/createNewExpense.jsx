export async function createNewExpense({ category, amount, expirationPayment }) {
    try {
        const response = await fetch('http://localhost/backend_php_spese/insertNewExpenses.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                token: sessionStorage.getItem('token'),
                categoria: category,
                importo: amount,
                data_scadenza: expirationPayment
            })
        })
        const data = await response.json()
        console.log(data)
        if (data.success) {
            alert('Expense created successfully!')
            return data
        } else {
            alert(data.message)
        }
    } catch (error) {
        console.log(error)
    }
}