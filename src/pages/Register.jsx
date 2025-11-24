import { useState } from "react";
import { useDispatch } from "react-redux";
import { register } from "../features/auth/authSlice";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const dispatch = useDispatch();
  const nav = useNavigate();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(register(form)).unwrap();
      nav("/");
    } catch (err) {
      alert(err.message || JSON.stringify(err));
    }
  };

  return (
    <div className="col-md-4 mx-auto mt-5">
      <h3 className="text-center mb-3">Register</h3>
      <form onSubmit={submit} className="card p-4 shadow">
        <input name="name" className="form-control mb-3" placeholder="Name" onChange={change} required />
        <input name="email" type="email" className="form-control mb-3" placeholder="Email" onChange={change} required />
        <input name="password" type="password" className="form-control mb-3" placeholder="Password" onChange={change} required />
        <button className="btn btn-primary w-100">Create Account</button>
      </form>
    </div>
  );
}
