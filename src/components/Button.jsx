function Button({ label }) {
    return <button style={{
        border: '1px solid #ccc',
        borderRadius: '4px',
        backgroundColor: '#f5f5f5',
        padding: '8px 16px',
        cursor: 'pointer',
        fontSize: '16px',   
        margin:5
    }}
    >{label}</button>
}   
export {Button}