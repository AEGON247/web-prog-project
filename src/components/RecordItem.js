import React from 'react';

const RecordItem = (props) => {
  const { record, deleteRecord } = props;
  
  return (
    <tr className="record-item">
      <td>{record.name}</td>
      <td>{record.course}</td>
      <td className="grade-cell"><strong>{record.grade}</strong></td>
      <td>
        <button 
          className="btn-delete" 
          onClick={() => deleteRecord(record.id)}
          aria-label={"Delete " + record.name}
        >
          Remove
        </button>
      </td>
    </tr>
  );
}

export default RecordItem;
