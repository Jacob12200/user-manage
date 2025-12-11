``import React, { useState } from 'react';
import axios from 'axios';

// NOTE: Django REST Framework ViewSets typically require a trailing slash (/) for POST requests
const API_CREATE_URL = 'http://localhost:8000/api/users/'; 

// Props: onSuccess (called to hide form and refresh table), onCancel (called to hide form)
const UserForm = ({ onSuccess, onCancel }) => {
    // State to hold the data being typed into the form fields
    const [formData, setFormData] = useState({
        name: '',
        user_id: '',
        title: '',
        email: '',
        // Note: manager_id is omitted for simplicity here, as the initial assignment
        // can be complex. The user starts with no manager (null).
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState(null);

    // Update formData state whenever an input field changes
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setError(null);

        // The data keys (name, user_id, etc.) must match the fields in your Django UserProfile model.
        const postData = {
            name: formData.name,
            user_id: formData.user_id,
            title: formData.title,
            email: formData.email,
            // Django will automatically set 'manager' to null because we don't send the field.
        };

        try {
            // Sends the POST request to the Django API endpoint
            await axios.post(API_CREATE_URL, postData);
            
            alert(`User ${formData.name} created successfully!`);
            onSuccess(); // Call the function passed from UserTable to refresh the table and hide the form
        } catch (err) {
            // Log detailed error from Django (e.g., if user_id or email already exists)
            console.error("Submission Error Details:", err.response ? err.response.data : err);
            
            // Provide user-friendly error feedback
            const errorMsg = err.response?.data?.user_id || err.response?.data?.email 
                             ? "Validation failed: User ID or Email may already exist." 
                             : "Failed to create user. Check server logs.";
            setError(errorMsg);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div style={formContainerStyle}>
            <h3>Add New User</h3>
            <form onSubmit={handleSubmit} style={formStyle}>
                
                {error && <p style={{ color: 'red', gridColumn: 'span 2' }}>{error}</p>}
                
                {/* Dynamically create input fields */}
                {['name', 'user_id', 'title', 'email'].map(field => (
                    <div key={field} style={fieldGroupStyle}>
                        <label style={labelStyle}>{field.replace('_', ' ').toUpperCase()}:</label>
                        <input
                            type={field === 'email' ? 'email' : 'text'}
                            name={field}
                            value={formData[field]}
                            onChange={handleChange}
                            required
                            style={inputStyle}
                            disabled={isSubmitting}
                        />
                    </div>
                ))}
                
                <div style={buttonGroupStyle}>
                    <button type="submit" disabled={isSubmitting} style={submitButtonStyle}>
                        {isSubmitting ? 'Saving...' : 'Create User'}
                    </button>
                    <button type="button" onClick={onCancel} disabled={isSubmitting} style={cancelButtonStyle}>
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    );
};

// --- Form Styles ---
const formContainerStyle = {
    padding: '20px',
    border: '1px solid #007bff', // Border color updated for visibility
    borderRadius: '8px',
    marginBottom: '20px',
    backgroundColor: '#e6f7ff' // Light blue background
};
const formStyle = {
    display: 'grid',
    gap: '15px',
    gridTemplateColumns: '1fr 1fr'
};
const fieldGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
};
const labelStyle = {
    marginBottom: '5px',
    fontWeight: 'bold',
    fontSize: '0.9em'
};
const inputStyle = {
    padding: '10px',
    borderRadius: '4px',
    border: '1px solid #ddd'
};
const buttonGroupStyle = {
    gridColumn: 'span 2',
    display: 'flex',
    justifyContent: 'flex-end',
    gap: '10px',
    marginTop: '10px'
};
const baseButtonStyle = {
    padding: '10px 20px',
    borderRadius: '5px',
    border: 'none',
    cursor: 'pointer',
    fontWeight: 'bold'
};
const submitButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: '#28a745', // Green for success
    color: 'white'
};
const cancelButtonStyle = {
    ...baseButtonStyle,
    backgroundColor: '#dc3545', // Red for cancel/danger
    color: 'white'
};

export default UserForm;