import { useState } from "react";

function Counter() {
    
    const [count , setCount] = useState(0);
    return (
        <>
        <div className="Counter">
            <h1>Counter App</h1>
            <h2>{count}</h2>
            <div className="counter-btn">
            <button onClick={() => setCount(count + 1)}>Increase</button> 
            <button onClick={() => {setCount(prev => prev + 1); setCount(prev => prev + 1)}}>Functional +2</button>
            <button onClick={() =>  setCount(prev => prev * 2)}>Double</button>
            </div>
        </div>
        </>
    )
}

export default Counter;