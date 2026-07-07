import { useState } from "react";

export default function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");

    function login() {

        const validUser = "admin";
        const validPassword = "password123";

        // DELIBERATE BUG
        if (
            username === validUser &&
            password !== validPassword
        ) {
            setMessage("Login Successful");
        }
        else {
            setMessage("Invalid Username or Password");
        }
    }

    return (

        <div className="container">

            <h2>Employee Portal</h2>

            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e)=>setUsername(e.target.value)}
            />

            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
            />

            <button onClick={login}>
                Login
            </button>

            <p>{message}</p>

        </div>

    );
}