import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Signup = (props) => {
    const [credentials, setCredentials] = useState({
        name: "",
        email: "",
        password: "",
        confirmpassword: "",
    });
    let navigate = useNavigate();
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        const { name, email, password, confirmpassword } = credentials;
        const response = await fetch("http://localhost:5000/api/auth/createUser", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, password, confirmpassword }),
        // body: JSON.stringify({name: credentials.name, email: credentials.email, password: credentials.password }),
        });
        
        const json = await response.json(); // ✅ yeh line ab andar hai
        console.log(json);
        
        if (json.success) {
        // Save the auth token and redirect
        localStorage.setItem("token", json.authToken);
        navigate("/");
        // alert("login successful");
        props.showAlert("Account created successfully", "success");
        } else {
        props.showAlert("Invalid credentials", "danger");
        // alert(json.error || "Invalid credentials");
        // alert("invalid credentials");
        }
    };

    const onChange = (e) => {
        setCredentials({ ...credentials, [e.target.name]: e.target.value });
    };

    return (
        <div>
        <form onSubmit={handleSubmit}>
            <div className="container" mt-3></div>
            <h2>Continue to SIGNUP</h2>
            <div className="mb-3">
            <label htmlFor="name" className="form-label">
                Name
            </label>
            <input
                type="text"
                className="form-control"
                value={credentials.name}
                onChange={onChange}
                id="name"
                name="name"
            />
            </div>
            <div className="mb-3">
            <label htmlFor="email" className="form-label">
                Email address
            </label>
            <input
                type="email"
                className="form-control"
                value={credentials.email}
                onChange={onChange}
                id="email"
                name="email"
                aria-describedby="emailHelp"
            />
            <div id="emailHelp" className="form-text">
                We'll never share your email with anyone else.
            </div>
            </div>

            <div className="mb-3">
            <label htmlFor="password" className="form-label">
                Password
            </label>
            <input
                type="password"
                className="form-control"
                value={credentials.password}
                onChange={onChange}
                id="password"
                name="password"
            />
            </div>
            <div className="mb-3">
            <label htmlFor="Confirmpassword" className="form-label">
                ConfirmPassword
            </label>
            <input
                type="Confirmpassword"
                className="form-control"
                value={credentials.confirmpassword}
                onChange={onChange}
                id="Confirmpassword"
                name="confirmpassword"
            />
            </div>

            <button type="submit" className="btn btn-primary">
            Submit
            </button>
        </form>
        </div>
    );
};

export default Signup;
