import { useState } from 'react';
import { createNewExpense } from '../modules/createNewExpense';

import Button from './Button';
import Modal from 'react-bootstrap/Modal';
import UserInput from './UserInput';

import 'bootstrap/dist/css/bootstrap.min.css';

function ExpensesModal({ showModal, handleClose }) {
    const [category, setCategory] = useState('');
    const [amount, setAmount] = useState('');
    const [expirationPayment, setExpirationPayment] = useState('');

    const handleSave = async () => {
        if (category === '' || amount === '' || expirationPayment === '') {
            alert('Please fill in all the fields')
            return
        }
        await createNewExpense({ category, amount, expirationPayment })
        handleClose()
    }


    return (
        <>
            <Modal show={showModal} onHide={handleClose}>
                <Modal.Header style={{ backgroundColor: 'rgba(0, 0, 0, 0.68)' }} closeButton>
                    <Modal.Title style={{ color: 'white' }}>Insert Expenses</Modal.Title>
                </Modal.Header>
                <Modal.Body style={{ backgroundColor: 'rgba(0, 0, 0, 0.68)' }}>
                    <UserInput style={{ width: '100%' }} onChange={(e) => setCategory(e.target.value)} value={category} type="text" placeholder="Category" />
                    <UserInput style={{ width: '100%' }} onChange={(e) => setAmount(e.target.value)} value={amount} type="number" placeholder="Amount" />
                    <UserInput style={{ width: '100%' }} onChange={(e) => setExpirationPayment(e.target.value)} value={expirationPayment} type="date" placeholder="Expiration Payment" />
                </Modal.Body>
                <Modal.Footer style={{ backgroundColor: 'rgba(0, 0, 0, 0.68)' }} className='d-flex justify-content-between'>
                    <Button variant="secondary" style={{ width: '100%' }} onClick={handleClose} text={"Close"} />
                    <Button variant="primary" style={{ width: '100%' }} onClick={handleSave} text={"Save Expenses"} />
                </Modal.Footer>
            </Modal>
        </>
    );
}

export default ExpensesModal;