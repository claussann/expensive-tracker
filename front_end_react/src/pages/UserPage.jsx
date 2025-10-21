import { useState, useEffect, useMemo } from 'react';
import { getExpenses } from '../modules/getExpenses';
import { deleteExpenses } from '../modules/deleteExpenses';
import { deleteToken } from '../modules/deleteToken';

import Button from '../components/Button';
import ExpensesCards from '../components/ExpensesCard';
import ExpensesModal from '../components/ExpensesModal';

import 'bootstrap/dist/css/bootstrap.min.css';

function UserPage() {
    // Stato per memorizzare i dati dell'utente
    const [userData, setUserData] = useState(null);

    // Stato per gestire il modal
    const [showModal, setShowModal] = useState(false);

    // Funzione per aprire il modal
    const openModal = () => {
        setShowModal(true);
    };

    // Funzione per chiudere il modal
    const handleClose = () => {
        setShowModal(false);
    };

    // logout utente
    const logout = async () => {
        const token = sessionStorage.getItem('token');
        if(!token){
            window.location.href = "/login";
            return
        }

        try{
            const response = await deleteToken()
            console.log("risposta eliminazione token" + response)
            
            //pulisco la sessione
            sessionStorage.removeItem('token');
            window.location.href = "/login";
        } catch (error) {
            console.log(error)
            alert('Errore durante il logout' + error)
        }
    }
    // Stato per gestire il caricamento
    const [loading, setLoading] = useState(true);

    // Hook useEffect: esegue il codice alla prima renderizzazione del componente
    useEffect(() => {
        const getDataUserFromToken = async () => {
            try {
                // Prendi il token dalla sessione
                const token = sessionStorage.getItem('token');

                // Se non c'è token, reindirizza al login
                if (!token) {
                    window.location.href = "/login";
                    return;
                }

                // Richiesta al backend per ottenere i dati utente
                const response = await fetch('http://localhost/backend_php_spese/getDataUser.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ token }) // invio token al backend
                });

                // Converte la risposta in JSON
                const data = await response.json();
                console.log("Dati utente dal backend:", data);

                // Se il backend conferma successo
                if (data.success) {
                    // Salva i dati utente nello stato
                    // Se spese è undefined, lo impostiamo a un array vuoto
                    setUserData({
                        ...data.user,
                        spese: Array.isArray(data.user.spese) ? data.user.spese : []
                    });
                } else {
                    // Se token non valido / sessione scaduta, reindirizza al login
                    alert("Sessione scaduta, rifai il login");
                    window.location.href = "/login";
                }
            } catch (error) {
                // Gestione errori fetch
                console.error("Errore fetch dati utente:", error);
            } finally {
                // Fine caricamento
                setLoading(false);
            }
        };

        // Esegui la funzione appena il componente viene montato
        getDataUserFromToken();
        getExpenses();
    }, [showModal]);

    // funzione cancella spesa
    const deleteExpense = (categoria, data_scadenza, importo) => {
        const confirmation = prompt("Are you sure you want to delete this expense? yes/no");
        if (confirmation === null) {
            return;
        } else if (confirmation.toLowerCase() === "yes" || confirmation.toLowerCase() === "si") {
            deleteExpenses(categoria, data_scadenza, importo);
            window.location.reload();
        } else {
            return;
        }
    }

    //spese totali

    const totalExpenses = useMemo(() =>
        userData?.spese?.reduce((total, expense) => total + parseFloat(expense.importo), 0).toFixed(2),
        [userData?.spese]
    );

    // Se è ancora in caricamento, mostra messaggio
    if (loading) {
        return <p style={{ color: "white" }}>Caricamento dati...</p>;
    }

    // Se non ci sono dati, mostra errore
    if (!userData) {
        return <p style={{ color: "white" }}>Errore nel caricamento dei dati.</p>;
    }

    return (
        <div className="container" style={{
            borderRadius: '20px',
            background: 'linear-gradient(rgb(81, 81, 81), rgb(0, 0, 0))',
            color: 'white'
        }}>
            {/* Sezione intestazione */}
            <div className="row d-flex justify-content-between">
                <div className="col-12 p-2">
                    <h1 className="title m-5" style={{ textAlign: 'start' }}>Welcome {userData.nome}</h1>
                </div>

                {/* Info utente */}
                <div className="col-12 col-md-6 p-5">
                    <p>Name: {userData.nome}</p>
                    <p>Surname: {userData.cognome}</p>
                    <p>Email: {userData.email}</p>
                    <p>Date of birth: {userData.data_nascita}</p>
                </div>

                {/* Pulsante inserimento spesa + totale spese e logout */}
                <div className="col-12 col-md-6">
                    <div className="row">
                        <div className="col-12 d-flex justify-content-center">
                            <h4>Your total expenses are: {totalExpenses}</h4>
                        </div>
                        <div className="col-12 d-flex justify-content-center">
                            <h4>Insert new expense:</h4>
                        </div>
                    </div>
                    <div className="col-12 d-flex justify-content-center">
                        <Button text="Insert" onClick={openModal} />
                    </div>
                    <div className="col-12 d-flex justify-content-center">
                        <Button text="Logout" onClick={logout} />
                    </div>
                </div>
            </div>

            {/* Lista spese */}
            <div className="row">
                <div className="col-12 d-flex justify-content-center">
                    {/* Se non ci sono spese */}
                    {userData.spese.length === 0 ? (
                        <div className="col-6 mt-2 border border-light p-3 mb-5"
                            style={{
                                borderRadius: '20px',
                                background: 'linear-gradient(rgb(81, 81, 81), rgb(0, 0, 0))',
                                color: 'white'
                            }}>
                            <h3 style={{ textAlign: 'center' }}>You don't have any expenses yet</h3>
                        </div>
                    ) : (
                        // Se ci sono spese, mostra la lista
                        <div className="col-12 mt-3 mb-5">
                            <div className="col-12">
                                <h3 style={{ textAlign: 'center' }}>This is your expenses situation:</h3>
                            </div>
                            <div className="col-12 d-flex flex-wrap justify-content-center mt-3">
                                {userData.spese.map((spesa, index) => (
                                    <ExpensesCards
                                        key={index}
                                        id={spesa.id}
                                        category={spesa.categoria}
                                        amount={spesa.importo}
                                        expirationPayment={spesa.data_scadenza}
                                        onClick={() => deleteExpense(spesa.categoria, spesa.data_scadenza, spesa.importo)}
                                    />
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            {showModal && <ExpensesModal showModal={showModal} handleClose={handleClose} />}
        </div>
    );
}

export default UserPage;
