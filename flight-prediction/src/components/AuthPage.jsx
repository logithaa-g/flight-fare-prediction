// src/components/AuthPage.jsx

import React, { useState } from 'react';

const AuthPage = ({ onAuthSuccess, onSignOut }) => {
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError(''); // Clear previous errors

    // --- Authentication Logic Placeholder ---
    
    if (isSignIn) {
      // 1. **Call your Sign-In API/Service** here (e.g., axios.post('/api/signin', { email, password }))
      console.log('Attempting Sign In with:', email, password);
      
      // 2. **On Successful Sign-In:**
      //    Example: onAuthSuccess(userData);
      
      // 3. **On Failure:**
      //    Example: setError('Invalid email or password.');
      
    } else {
      // 1. **Call your Sign-Up API/Service** here
      console.log('Attempting Sign Up with:', email, password);
      
      // 2. **On Successful Sign-Up:**
      //    Example: onAuthSuccess(newUserData);
      
      // 3. **On Failure:**
      //    Example: setError('Registration failed. Please try again.');
    }
    
    // --- End Authentication Logic Placeholder ---
  };

  const handleSignOut = () => {
      // 1. **Call your Sign-Out API/Service** here (e.g., fetch('/api/signout'))
      console.log('Signing out...');
      // 2. **Clear user session/token** (e.g., localStorage.removeItem('token'))
      // 3. **Call the parent sign-out handler**
      onSignOut();
  }

  return (
    <div className="auth-container" style={{ padding: '20px', maxWidth: '400px', margin: 'auto' }}>
      <h2>{isSignIn ? 'Sign In' : 'Sign Up'}</h2>
      
      {/* Display Sign-In/Sign-Up Form */}
      <form onSubmit={handleSubmit}>
        <input 
          type="email" 
          placeholder="Email" 
          value={email} 
          onChange={(e) => setEmail(e.target.value)} 
          required 
          style={{ display: 'block', margin: '10px 0', padding: '10px', width: '100%' }}
        />
        <input 
          type="password" 
          placeholder="Password" 
          value={password} 
          onChange={(e) => setPassword(e.target.value)} 
          required 
          style={{ display: 'block', margin: '10px 0', padding: '10px', width: '100%' }}
        />
        
        {error && <p style={{ color: 'red' }}>{error}</p>}

        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
          {isSignIn ? 'Sign In' : 'Sign Up'}
        </button>
      </form>

      <p style={{ marginTop: '15px' }}>
        {isSignIn ? "Don't have an account?" : "Already have an account?"}
        <button 
          onClick={() => setIsSignIn(!isSignIn)} 
          style={{ background: 'none', border: 'none', color: 'blue', cursor: 'pointer', marginLeft: '5px' }}
        >
          {isSignIn ? 'Sign Up' : 'Sign In'}
        </button>
      </p>
      
      {/* Example Sign-Out button (you'd normally place this on the main app page) */}
      <button 
          onClick={handleSignOut} 
          style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: 'gray', color: 'white', cursor: 'pointer' }}
        >
          Sign Out (Example)
        </button>
    </div>
  );
};

export default AuthPage;