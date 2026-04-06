import React, { Component } from 'react';

class Profile extends Component {
  constructor(props) {
    super(props);
    const users = JSON.parse(localStorage.getItem('srm_users') || '[]');
    const currentUserData = users.find(u => u.username === props.currentUser) || {};
    const allRecords = JSON.parse(localStorage.getItem('srm_records') || '[]');
    const userRecords = allRecords.filter(r => r.name === props.currentUser);

    this.state = {
      email: currentUserData.email || '',
      qualifications: currentUserData.qualifications || '',
      password: currentUserData.password || '',
      records: userRecords,
      message: ''
    };

    this.handleSubmit = this.handleSubmit.bind(this);
    this.handleChange = this.handleChange.bind(this);
  }

  handleChange(e) {
    this.setState({ [e.target.name]: e.target.value });
  }

  handleSubmit(e) {
    e.preventDefault();
    const { email, qualifications } = this.state;
    const users = JSON.parse(localStorage.getItem('srm_users') || '[]');
    const userIndex = users.findIndex(u => u.username === this.props.currentUser);

    if (userIndex !== -1) {
      users[userIndex].email = email;
      users[userIndex].qualifications = qualifications;
      localStorage.setItem('srm_users', JSON.stringify(users));
      this.setState({ message: 'Profile updated successfully!' });
      setTimeout(() => this.setState({ message: '' }), 3000);
    }
  }

  getGradeY(grade) {
    const grades = { 'S': 40, 'A': 80, 'B': 120, 'C': 160, 'D': 200, 'F': 240 };
    return grades[grade] || 260;
  }

  render() {
    const { email, qualifications, message, records } = this.state;
    const { currentUser } = this.props;

    const points = records.map((record, index) => {
      const x = records.length > 1 ? (index / (records.length - 1)) * 680 + 60 : 400;
      const y = this.getGradeY(record.grade);
      return { x, y, grade: record.grade };
    });

    const pathData = points.length > 1
      ? `M ${points.map(p => `${p.x},${p.y}`).join(' L ')}`
      : '';

    return (
      <div className="profile-container">
        <div className="dashboard-section">
          <h3 className="form-title-formal">Academic Performance Trend</h3>
          {records.length > 0 ? (
            <div className="chart-container-svg">
              <svg width="100%" height="300" viewBox="0 0 800 300">
                <g className="chart-grid">
                  {[40, 80, 120, 160, 200, 240].map((y, i) => (
                    <g key={y}>
                      <line x1="50" y1={y} x2="750" y2={y} />
                      <text x="30" y={y + 5} className="chart-axis-label">
                        {['S', 'A', 'B', 'C', 'D', 'F'][i]}
                      </text>
                    </g>
                  ))}
                </g>

                {pathData && (
                  <path d={pathData} className="trend-line" />
                )}

                {points.map((p, i) => (
                  <circle
                    key={i}
                    cx={p.x}
                    cy={p.y}
                    r="6"
                    className="trend-point"
                    style={{ animationDelay: `${i * 0.2}s` }}
                  >
                    <title>Grade: {p.grade}</title>
                  </circle>
                ))}
              </svg>
            </div>
          ) : (
            <p className="no-records">No academic records found for your account.</p>
          )}
        </div>

        <div className="profile-card">
          <div className="profile-header-formal">
            <div className="profile-avatar-large">
              <svg viewBox="0 0 24 24" fill="#004080" width="120" height="120">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z" />
              </svg>
            </div>
            <div className="profile-header-info">
              <h2 className="profile-username-main">{currentUser}</h2>
              <p className="profile-subtitle-formal">Account Dashboard</p>
            </div>
          </div>

          <div className="profile-details-formal">
            <div className="profile-readonly-row">
              <span className="readonly-label">User Name:</span>
              <span className="readonly-value">{currentUser}</span>
            </div>
            <div className="profile-readonly-row">
              <span className="readonly-label">Academic Qualifications:</span>
              <span className="readonly-value">{qualifications || 'Not set'}</span>
            </div>
            <div className="profile-readonly-row">
              <span className="readonly-label">Email Address:</span>
              <span className="readonly-value">{email || 'Not set'}</span>
            </div>
          </div>

          <form className="profile-form-formal" onSubmit={this.handleSubmit}>
            <h3 className="form-title-formal">Edit Profile Info</h3>
            {message && <p className="success-banner-formal">{message}</p>}

            <div className="form-group-formal">
              <label>Academic Qualifications</label>
              <input
                type="text"
                name="qualifications"
                value={qualifications}
                onChange={this.handleChange}
                placeholder="Enter your qualifications"
              />
            </div>

            <div className="form-group-formal">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={email}
                onChange={this.handleChange}
                placeholder="Enter your email address"
              />
            </div>

            <button type="submit" className="btn-submit-formal">Submit Changes</button>
          </form>
        </div>
      </div>
    );
  }
}

export default Profile;
