import React, { Component } from 'react';
import RecordForm from './RecordForm';
import RecordList from './RecordList';

class StudentRecordManager extends Component {
  constructor(props) {
    super(props);
    const savedRecords = JSON.parse(localStorage.getItem('srm_records'));
    this.state = {
      records: savedRecords || [
        { id: 1, name: "Sachin Mehta", course: "Computer Science", grade: "S" },
        { id: 2, name: "Arush James", course: "Mechanical Eng", grade: "A" }
      ],
      searchQuery: ''
    };
    this.addRecord = this.addRecord.bind(this);
    this.deleteRecord = this.deleteRecord.bind(this);
    this.handleSearch = this.handleSearch.bind(this);
  }

  handleSearch(e) {
    this.setState({ searchQuery: e.target.value });
  }

  addRecord(newRecord) {
    const updatedRecords = [...this.state.records, { ...newRecord, id: Date.now() }];
    this.setState({ records: updatedRecords });
    localStorage.setItem('srm_records', JSON.stringify(updatedRecords));
  }

  deleteRecord(id) {
    const updatedRecords = this.state.records.filter(record => record.id !== id);
    this.setState({ records: updatedRecords });
    localStorage.setItem('srm_records', JSON.stringify(updatedRecords));
  }

  render() {
    const filteredRecords = this.state.records.filter(record =>
      record.name.toLowerCase().includes(this.state.searchQuery.toLowerCase())
    );

    return (
      <main className="app-main">
        <section className="form-section">
          <h2>Add New Student Record</h2>
          <RecordForm addRecord={this.addRecord} />
        </section>
        
        <section className="list-section">
          <div className="search-container">
            <input
              type="text"
              className="search-input"
              placeholder="Search by student name..."
              value={this.state.searchQuery}
              onChange={this.handleSearch}
            />
          </div>
          
          <h2>Current Records</h2>
          <RecordList
            records={filteredRecords}
            deleteRecord={this.deleteRecord}
          />
        </section>
      </main>
    );
  }
}

export default StudentRecordManager;
