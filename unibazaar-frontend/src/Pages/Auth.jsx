import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient'; 
import './Auth.css';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState(''); 
  const [resetMode, setResetMode] = useState(false);
    const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!email) return alert("Please enter your email first!");
    
    setLoading(true);
    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: 'http://localhost:3000/reset-password', 
    });

    if (error) {
      alert("Error: " + error.message);
    } else {
      alert("Password reset link sent to your email!");
      setResetMode(false); 
    }
    setLoading(false);
  }

  const handleAuth = async (e) => {
    e.preventDefault();
    
    if (isLogin) {
      const { error } = await supabase.auth.signInWithPassword({ 
        email, 
        password 
      });

      if (error) alert(error.message);
      else navigate('/buy'); 
    } else {
      const { error } = await supabase.auth.signUp({ 
        email, 
        password,
        options: {
          emailRedirectTo: 'http://localhost:3000/buy',
          data: {
            display_name: fullName, 
          }
        }
      });

      if (error) alert(error.message);
      else alert("Success! Check your email to activate your account.");
    }
  };

 return (
    <div className="auth-container">
      <div className="auth-card">
        <h2>
          {resetMode ? 'Reset Password' : (isLogin ? 'Welcome Back!' : 'Create Account')}
        </h2>
        
        {resetMode ? (
          <form onSubmit={handleForgotPassword}>
            <p className="helper-text">Enter your email to receive a password reset link.</p>
            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="student@university.edu" 
                required 
              />
            </div>
            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Sending...' : 'Send Reset Link'}
            </button>
            <p className="toggle-text">
              <span onClick={() => setResetMode(false)}>Back to Login</span>
            </p>
          </form>
        ) : (

          <form onSubmit={handleAuth}>
            {!isLogin && (
              <div className="form-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  value={fullName} 
                  onChange={(e) => setFullName(e.target.value)} 
                  placeholder="John Doe" 
                  required 
                />
              </div>
            )}

            <div className="form-group">
              <label>Email</label>
              <input 
                type="email" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                placeholder="student@university.edu" 
                required 
              />
            </div>
            
            <div className="form-group">
              <label>Password</label>
              <input 
                type="password" 
                value={password} 
                onChange={(e) => setPassword(e.target.value)} 
                placeholder="••••••••" 
                required 
              />
            </div>

            {isLogin && (
              <p className="forgot-password-link" onClick={() => setResetMode(true)}>
                Forgot Password?
              </p>
            )}
            
            <button type="submit" className="auth-btn" disabled={loading}>
              {loading ? 'Processing...' : (isLogin ? 'Login' : 'Sign Up')}
            </button>
          </form>
        )}

        {!resetMode && (
          <p className="toggle-text">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? ' Sign Up' : ' Login'}
            </span>
          </p>
        )}
      </div>
    </div>
  );
};

export default Auth;