import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom';

const Login = (props) => {
const [credentials, setCredentials] = useState({ email: "", password: "" })
let navigate = useNavigate();

const handleSubmit = async (e) => {
    e.preventDefault();
        
        const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: credentials.email, password: credentials.password }),
        });
        
        const json = await response.json();   // ✅ yeh line ab andar hai
        console.log(json);
        
        if (json.success) {
        // Save the auth token and redirect
        localStorage.setItem('token', json.authToken);
        navigate("/");
        /* The line `// alert(json.error || "Invalid credentials");` is a commented-out line of
        code in the JavaScript function for handling the login form submission. */
        alert("login successful");
        } else {
            props.showAlert("Invalid details", "danger");
            // alert(json.error || "Invalid credentials");
        // alert("invalid credentials");
        }
    }
    
    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value })
    }
    
    return (
        
        <div>
        <form onSubmit={handleSubmit}>
            <div className="container" mt-3 ></div>
            <h2>Continue to LOGIN</h2>
            <div className="mb-3">
            <label htmlFor="email" className="form-label">Email address</label>
            <input
                type="email"
                className="form-control"
                value={credentials.email}
                onChange={onChange}
                id="email"
                name='email'
                aria-describedby="emailHelp"
            />
            <div id="emailHelp" className="form-text">
                We'll never share your email with anyone else.
            </div>
            </div>
            
            <div className="mb-3">
            <label htmlFor="password" className="form-label">Password</label>
            <input
                type="password"
                className="form-control"
                value={credentials.password}
                onChange={onChange}
                id="password"
                name='password'
            />
            </div>
            
            <button type="submit" className="btn btn-primary">Submit</button>
        </form>
        </div>
    )
    }
    
    export default Login;
