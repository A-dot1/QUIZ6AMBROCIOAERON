import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { register } from '../actions/userActions';

const SignUp = () => {
  const [form, setForm] = useState({
    username: '',
    email: '',
    first_name: '',
    last_name: '',
    phone_number: '',
    location: '',
    gender: '',
    password: '',
    confirm_password: '',
  });
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userRegister = useSelector((state) => state.userRegister);
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo, error, loading } = userRegister;
  const { userInfo: loggedInUser } = userLogin;
  const [validationError, setValidationError] = useState('');

  useEffect(() => {
    if (loggedInUser) {
      navigate('/');
    } else if (userInfo) {
      navigate('/signin');
    }
  }, [userInfo, loggedInUser, navigate]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const submitHandler = (e) => {
    e.preventDefault();
    if (!form.email.includes('@')) {
      setValidationError('Enter a valid email address.');
      return;
    }
    if (form.password.length < 8) {
      setValidationError('Password must be at least 8 characters.');
      return;
    }
    if (form.password !== form.confirm_password) {
      setValidationError('Passwords do not match.');
      return;
    }
    setValidationError('');
    dispatch(register(form));
  };

  return (
    <section className="page auth-wrap fade-in-up">
      <div className="page-head">
        <h2 className="page-title">Create Account</h2>
        <p className="page-subtitle">Get started as a customer, seller, or administrator.</p>
      </div>
      {validationError && <p className="status-error">{validationError}</p>}
      {error && <p className="status-error">{error}</p>}
      <form onSubmit={submitHandler} className="auth-grid">
        <input className="field" name="username" placeholder="Username" value={form.username} onChange={handleChange} required />
        <input className="field" name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
        <input className="field" name="first_name" placeholder="First Name" value={form.first_name} onChange={handleChange} required />
        <input className="field" name="last_name" placeholder="Last Name" value={form.last_name} onChange={handleChange} required />
        <input className="field" name="phone_number" placeholder="Phone Number" value={form.phone_number} onChange={handleChange} required />
        <input className="field" name="location" placeholder="Location" value={form.location} onChange={handleChange} required />
        <input className="field full" name="gender" placeholder="Gender" value={form.gender} onChange={handleChange} required />
        <input className="field" name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
        <input className="field" name="confirm_password" type="password" placeholder="Confirm Password" value={form.confirm_password} onChange={handleChange} required />
        <button className="btn btn-primary full" type="submit" disabled={loading}>Sign Up</button>
      </form>
    </section>
  );
};

export default SignUp;
