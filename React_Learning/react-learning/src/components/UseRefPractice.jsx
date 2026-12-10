import { useRef } from "react";
import { useState } from "react";

function RefExample() {
    const number = useRef(0);
    const [count, setCount] = useState(0)

    function increase() {
        number.current++;
        console.log(number.current);
    }
    return (
    <>
    <h2>State: {count}</h2>
    <h2>Ref: {number.current}</h2>

    <button onClick={() => setCount(count +1)}>Update State</button>
    <button onClick={() => {
        number.current++;
        console.log(number.current);
    }}>Update Ref</button>
    </>
    );
}
export default RefExample;