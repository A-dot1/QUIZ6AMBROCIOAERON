import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../actions/userActions';

const SignIn = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const userLogin = useSelector((state) => state.userLogin);
  const { userInfo, error, loading } = userLogin;

  useEffect(() => {
    if (userInfo) {
      navigate('/');
    }
  }, [userInfo, navigate]);

  const submitHandler = (e) => {
    e.preventDefault();
    dispatch(login(email, password));
  };

  return (
    <section className="auth-wrap page fade-in-up">
      <div className="page-head">
        <h2 className="page-title">Welcome Back</h2>
        <p className="page-subtitle">Sign in to manage bookings, profile, and payments.</p>
      </div>
      {error && <div className="status-error">{error}</div>}
      <form onSubmit={submitHandler} className="form-stack">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="field"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="field"
          required
        />
        <button className="btn btn-primary" type="submit" disabled={loading}>{loading ? 'Signing In...' : 'Sign In'}</button>
      </form>
    </section>
  );
};

export default SignIn;
