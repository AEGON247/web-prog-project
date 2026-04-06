import React, { Component } from 'react';

class RecordForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      name: '',
      course: '',
      grade: ''
    };

    this.handleChange = this.handleChange.bind(this);
    this.handleSubmit = this.handleSubmit.bind(this);
  }

  handleChange(e) {
    this.setState({
      [e.target.name]: e.target.value
    });
  }

  handleSubmit(e) {
    e.preventDefault();
    const { name, course, grade } = this.state;
    if (!name || !course || !grade) {
      alert("Please fill in all fields.");
      return;
    }

    this.props.addRecord({ name, course, grade });

    this.setState({ name: '', course: '', grade: '' });
  }

  render() {
    return (
      <form onSubmit={this.handleSubmit} className="record-form">
        <div className="form-group">
          <label htmlFor="name">Student Name</label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="E.g., John Doe"
            value={this.state.name}
            onChange={this.handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="course">Course</label>
          <input
            type="text"
            id="course"
            name="course"
            placeholder="E.g., Software Engineering"
            value={this.state.course}
            onChange={this.handleChange}
          />
        </div>

        <div className="form-group">
          <label htmlFor="grade">Grade</label>
          <select
            id="grade"
            name="grade"
            value={this.state.grade}
            onChange={this.handleChange}
          >
            <option value="">Select a Grade</option>
            <option value="S">S</option>
            <option value="A">A</option>
            <option value="B">B</option>
            <option value="C">C</option>
            <option value="D">D</option>
            <option value="E">E</option>
            <option value="F">F</option>
          </select>
        </div>

        <button type="submit" className="btn-submit">Add Record</button>
      </form>
    );
  }
}

export default RecordForm;
