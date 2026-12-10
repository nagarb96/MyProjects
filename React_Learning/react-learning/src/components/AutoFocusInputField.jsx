import {useRef} from 'react';
import { useEffect } from 'react';

function AutoFocus() {
const emailRef = useRef(null); 

useEffect(() => {emailRef.current.focus();},[]);
return (
    <>
    <h2>Login Auto Focus Input</h2>
    <label htmlFor="email">Email Address</label>
    <input ref={emailRef} type="email" placeholder='Enter your email' id='email'/>
    <label htmlFor="password">Password</label>
    <input type='password' placeholder='Enter Password' id='password'/>
    <button>Login</button>
    </>
)
}

export default AutoFocus;