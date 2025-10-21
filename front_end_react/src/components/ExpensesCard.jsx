import Button from './Button'
import 'bootstrap/dist/css/bootstrap.min.css'
import '../App.css'

function ExpensesCards({ id, category, amount, expirationPayment, onClick }) {
    return (
        <div className="expense-cards col-10 col-md-4">
            <div>Category: {category}</div>
            <div>Amount: {amount} €</div>
            <div>Expiration_Date: {expirationPayment}</div>
            <div style={{ display: 'flex', justifyContent: 'center' }}>
                <Button style={{ width: '100%' }} text="Delete" onClick={onClick} />
            </div>
        </div>
    )
}

export default ExpensesCards