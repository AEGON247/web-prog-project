import React from 'react';
import RecordItem from './RecordItem';

function RecordList({ records, deleteRecord }) {
  if (records.length === 0) {
    return <p className="no-records">No student records found. Please add a new record.</p>;
  }

  return (
    <div className="record-list-container">
      <table className="record-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Course Name</th>
            <th>Grade</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {records.map((record) => (
            <RecordItem 
              key={record.id} 
              record={record} 
              deleteRecord={deleteRecord} 
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecordList;
