function Employee({name,position, salary = 20000}) {
    return (
        <>
        <div className="container">
            <h2>{name}</h2>
            <p>{position}</p>
            <p>Salary: ₹{salary.toLocaleString('en-IN')}</p>
        </div>
        </>   
    )
}

export default Employee;