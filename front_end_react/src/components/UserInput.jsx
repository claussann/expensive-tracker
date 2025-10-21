import '../App.css'
function UserInput({ onChange, type, value, placeholder, id }) {
    return (
        <div className='form'>
            <div>
                <label className="label" for={id}>{placeholder}</label>
            </div>
            <div>
                <input id={id} className="userInput" placeholder={placeholder} type={type} onChange={onChange} value={value} />
            </div>
        </div>
    )
}

export default UserInput