export async function deleteExpenses(categoria, data_scadenza, importo) {
    const response = await fetch('http://localhost/backend_php_spese/deleteExpenses.php', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({
            token: sessionStorage.getItem('token'),
            categoria: categoria,
            importo: importo,
            data_scadenza: data_scadenza
        })
    })
    const data = await response.json()
    console.log(data)
    if(data.success) {
        alert('Expense deleted successfully!')
        return data
    } else {
        alert(data.message)
    }
    return data
}