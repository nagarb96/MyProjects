function Student(props) {
    return (
        <div className="container">
            <h3 className="schoolName">{props.schoolName}</h3>
            <h2 className="Name">{props.name}</h2>
            <p className="category">{props.category}</p>
            <p className="age">{props.age}</p>

        </div>
    )
}

export default Student;


// function Student({schoolName, name, category, age}) {
//     return (
//         <div className="container">
//             <h3 className="schoolName">{schoolName}</h3>
//             <h2 className="Name">{name}</h2>
//             <p className="category">{category}</p>
//             <p className="age">{age}</p>

//         </div>
//     )
// }

// export default Student;

