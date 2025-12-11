import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let err = {};

    if (!form.email.includes("@")) err.email = "Enter a valid email";
    if (form.password.length < 6) err.password = "Password must be 6 characters";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const loginHandler = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Login Successful!");
    }
  };

  return (
    <div className="form-container">
      <h1>Login</h1>

      <form onSubmit={loginHandler}>
        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <p className="error">{errors.email}</p>

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <p className="error">{errors.password}</p>

        <button type="submit">Login</button>

        <a href="/register">Create new account</a>
      </form>
    </div>
  );
}
