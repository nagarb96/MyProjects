
function Product(props) {
    return (
        <>   
        <div className="container">
            <p>{props.name}</p>
            <p>{props.price}</p>
            <p>{props.category}</p>
        </div>
        </>
    )
}

export default Product;