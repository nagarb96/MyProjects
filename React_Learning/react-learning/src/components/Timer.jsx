import {useEffect, useState} from 'react';


// function Timer(){
//     useEffect(() => {
//         const timer = setInterval(() => {
//             console.log('Timer Running');
//         },1000);
//         return () => {
//             clearInterval(Timer);
//         };
//     },[]);
//     return (
//         <h2>Timer Component</h2>
//     )
// }
    
// export default Timer;

function Timer() {
    const [count , setCount] = useState(0);
    
    useEffect(() => {
        console.log("Effect Started")

        return () => {
            console.log("Effect Cleanup");
        }
    }, [count]);
    

    return (
        <>
        <h2>Count: {count}</h2>
        <button onClick={() => setCount(count + 1)}>Increase</button>
        </>
    )
    }


export default Timer;