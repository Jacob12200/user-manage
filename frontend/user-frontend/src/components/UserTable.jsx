import React, { useState, useEffect } from 'react';
import axios from 'axios';

const API_URL = 'http://localhost:8000/api/users/'; 

const UserTable = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // ... (unchanged fetchUsers logic) ...
    const fetchUsers = async () => {
      try {
        const response = await axios.get(API_URL);
        setUsers(response.data); 
      } catch (err) {
        setError("Failed to fetch user data. Check network and ensure Django is running.");
        console.error("Fetch Error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); 

  // --- NEW FUNCTION ---
  const handleAddUserClick = () => {
    // For now, this just logs a message. 
    // Later, you will replace this with logic to open a modal or navigate to a form.
    console.log("Add User button clicked! Time to open the form.");
    alert("You clicked the Add User button! (Form coming soon)");
  };
  // --------------------

  if (loading) return <div style={pageStyle}><p>Loading User Directory...</p></div>;
  if (error) return <div style={pageStyle}><p style={{ color: 'red' }}>Error: {error}</p></div>;

  return (
    <div style={pageStyle}>
      <h1 style={headingStyle}>User Management System</h1>
      <hr style={hrStyle} />
      
      {/* --- NEW BUTTON ELEMENT --- */}
      <button 
        style={addButtonStyles} 
        onClick={handleAddUserClick}
      >
        ➕ Add New User
      </button>
      {/* -------------------------- */}
      
      <h2 style={subHeadingStyle}>User Directory</h2>
      
      {/* ... (rest of the table rendering remains the same) ... */}
      <table style={tableStyle}>
        <thead>
          <tr style={tableRowStyle}>
            <th style={tableHeaderStyle}>Name</th>
            <th style={tableHeaderStyle}>User ID</th>
            <th style={tableHeaderStyle}>Title</th>
            <th style={tableHeaderStyle}>Email</th>
            <th style={tableHeaderStyle}>Manager</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.user_id} style={tableRowStyle}>
              <td style={tableCellStyle}>{user.name}</td>
              <td style={tableCellStyle}>{user.user_id}</td>
              <td style={tableCellStyle}>{user.title}</td>
              <td style={tableCellStyle}>{user.email}</td>
              <td style={tableCellStyle}>{user.manager}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

// --- Basic Inline CSS Styles ---
// (Ensure these existing styles are still at the bottom of the file)
const pageStyle = {padding: '40px', fontFamily: 'Arial, sans-serif'}
const headingStyle = {color: '#343a40', marginBottom: '5px'}
const subHeadingStyle = {marginTop: '30px', marginBottom: '20px', fontSize: '1.5em'}
const hrStyle = {border: 'none', borderBottom: '1px solid #ccc', margin: '10px 0 20px 0'}
const tableStyle = {width: '100%', borderCollapse: 'collapse', textAlign: 'left', backgroundColor: '#fff'}
const tableHeaderStyle = {padding: '12px 10px', fontWeight: 'bold', borderBottom: '2px solid #343a40', color: '#333'}
const tableRowStyle = {borderBottom: '1px solid #eee'}
const tableCellStyle = {padding: '10px', color: '#555'};


// --- NEW BUTTON STYLES ---
const addButtonStyles = {
    backgroundColor: '#007bff', // Blue color
    color: 'white',
    padding: '10px 15px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    fontSize: '1em',
    fontWeight: 'bold',
    float: 'right', // Pushes the button to the right
    marginBottom: '15px' 
};
// --------------------------

export default UserTable;