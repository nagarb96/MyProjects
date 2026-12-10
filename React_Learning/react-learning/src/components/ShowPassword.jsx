import {useState} from "react";

function ShowPassword() {

    const [showPassword, setShowPassword] = useState(false);

return (
    <>
    <input type={showPassword ? "text" : "password"}/>
    <button onClick={() => setShowPassword(!showPassword)}>Show Password</button>
    </>
    
)

}

export default ShowPassword;