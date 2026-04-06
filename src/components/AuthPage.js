import React, { Component } from 'react';

class AuthPage extends Component {
  constructor(props) {
    super(props);
    this.state = {
      activeTab: 'login',
      loginUsername: '',
      loginPassword: '',
      signupUsername: '',
      signupPassword: '',
      signupConfirm: '',
      error: '',
      success: ''
    };

    this.handleLogin = this.handleLogin.bind(this);
    this.handleSignup = this.handleSignup.bind(this);
    this.handleChange = this.handleChange.bind(this);
    this.switchTab = this.switchTab.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value, error: '', success: '' });
  }

  switchTab(tab) {
    this.setState({ activeTab: tab, error: '', success: '' });
  }

  handleLogin(e) {
    e.preventDefault();
    const { loginUsername, loginPassword } = this.state;
    if (!loginUsername || !loginPassword) {
      this.setState({ error: 'Please fill in all fields.' });
      return;
    }
    const users = JSON.parse(localStorage.getItem('srm_users') || '[]');
    const match = users.find(
      u => u.username === loginUsername && u.password === loginPassword
    );
    if (!match) {
      this.setState({ error: 'Invalid username or password.' });
      return;
    }
    localStorage.setItem('srm_session', loginUsername);
    this.props.onAuthSuccess(loginUsername);
  }

  handleSignup(e) {
    e.preventDefault();
    const { signupUsername, signupPassword, signupConfirm } = this.state;
    if (!signupUsername || !signupPassword || !signupConfirm) {
      this.setState({ error: 'Please fill in all fields.' });
      return;
    }
    if (signupPassword !== signupConfirm) {
      this.setState({ error: 'Passwords do not match.' });
      return;
    }
    if (signupPassword.length < 4) {
      this.setState({ error: 'Password must be at least 4 characters.' });
      return;
    }
    const users = JSON.parse(localStorage.getItem('srm_users') || '[]');
    if (users.find(u => u.username === signupUsername)) {
      this.setState({ error: 'Username already exists.' });
      return;
    }
    users.push({ 
      username: signupUsername, 
      password: signupPassword,
      email: '',
      qualifications: ''
    });
    localStorage.setItem('srm_users', JSON.stringify(users));
    localStorage.setItem('srm_session', signupUsername);
    this.props.onAuthSuccess(signupUsername);
  }

  render() {
    const { activeTab, error } = this.state;

    return (
      <div className="auth-overlay">
        <div className="auth-card">
          <div className="auth-header">
            <h1 className="auth-title">VIT Student Record Manager</h1>
            <p className="auth-subtitle">Please sign in or create an account to continue</p>
          </div>

          <div className="auth-tabs">
            <button
              className={`auth-tab ${activeTab === 'login' ? 'auth-tab-active' : ''}`}
              onClick={() => this.switchTab('login')}
            >
              Login
            </button>
            <button
              className={`auth-tab ${activeTab === 'signup' ? 'auth-tab-active' : ''}`}
              onClick={() => this.switchTab('signup')}
            >
              Sign Up
            </button>
          </div>

          <div className="auth-form-container">
            {error && <p className="auth-error">{error}</p>}

            {activeTab === 'login' && (
              <form onSubmit={this.handleLogin} className="auth-form">
                <div className="auth-form-group">
                  <label htmlFor="loginUsername">Username</label>
                  <input
                    type="text"
                    id="loginUsername"
                    name="loginUsername"
                    placeholder="Enter your username"
                    value={this.state.loginUsername}
                    onChange={this.handleChange}
                  />
                </div>
                <div className="auth-form-group">
                  <label htmlFor="loginPassword">Password</label>
                  <input
                    type="password"
                    id="loginPassword"
                    name="loginPassword"
                    placeholder="Enter your password"
                    value={this.state.loginPassword}
                    onChange={this.handleChange}
                  />
                </div>
                <button type="submit" className="auth-btn">Login</button>
                <p className="auth-switch-hint">
                  Don't have an account?{' '}
                  <span className="auth-link" onClick={() => this.switchTab('signup')}>Sign Up</span>
                </p>
              </form>
            )}

            {activeTab === 'signup' && (
              <form onSubmit={this.handleSignup} className="auth-form">
                <div className="auth-form-group">
                  <label htmlFor="signupUsername">Username</label>
                  <input
                    type="text"
                    id="signupUsername"
                    name="signupUsername"
                    placeholder="Choose a username"
                    value={this.state.signupUsername}
                    onChange={this.handleChange}
                  />
                </div>
                <div className="auth-form-group">
                  <label htmlFor="signupPassword">Password</label>
                  <input
                    type="password"
                    id="signupPassword"
                    name="signupPassword"
                    placeholder="Choose a password (min. 4 chars)"
                    value={this.state.signupPassword}
                    onChange={this.handleChange}
                  />
                </div>
                <div className="auth-form-group">
                  <label htmlFor="signupConfirm">Confirm Password</label>
                  <input
                    type="password"
                    id="signupConfirm"
                    name="signupConfirm"
                    placeholder="Repeat your password"
                    value={this.state.signupConfirm}
                    onChange={this.handleChange}
                  />
                </div>
                <button type="submit" className="auth-btn">Create Account</button>
                <p className="auth-switch-hint">
                  Already have an account?{' '}
                  <span className="auth-link" onClick={() => this.switchTab('login')}>Login</span>
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }
}

export default AuthPage;
