import { useState } from "react";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    password: ""
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    let err = {};

    if (!form.name.trim()) err.name = "Name is required";
    if (!form.email.includes("@")) err.email = "Enter a valid email";
    if (form.phone.length !== 11) err.phone = "Phone must be 11 digits";
    if (!form.address.trim()) err.address = "Address is required";
    if (form.password.length < 6) err.password = "Password must be 6 characters";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (validate()) {
      alert("Registration Successful!");
      console.log(form);
    }
  };

  return (
    <div className="form-container">
      <h1>Register</h1>

      <form onSubmit={submitHandler}>
        <input
          type="text"
          placeholder="Full Name"
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <p className="error">{errors.name}</p>

        <input
          type="email"
          placeholder="Email"
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <p className="error">{errors.email}</p>

        <input
          type="number"
          placeholder="Phone Number"
          onChange={(e) => setForm({ ...form, phone: e.target.value })}
        />
        <p className="error">{errors.phone}</p>

        <input
          type="text"
          placeholder="Address"
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />
        <p className="error">{errors.address}</p>

        <input
          type="password"
          placeholder="Password"
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <p className="error">{errors.password}</p>

        <button type="submit">Register</button>

        <a href="/login">Already have an account? Login</a>
      </form>
    </div>
  );
}
