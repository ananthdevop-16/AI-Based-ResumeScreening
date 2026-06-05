import React from 'react';
// Import the core Swal object
import Swal from 'sweetalert2'; 

export default function Result() {
    
    const handleOpenAlert = () => {
        // Trigger the alert directly via a function call
        Swal.fire({
            title: 'Basic Usage',
            text: 'Hello World',
            icon: 'success', // Optional: adds a green checkmark
            confirmButtonText: 'Cool'
        });
    };

    return (
        <div style={{ padding: '20px' }}>
            <button onClick={handleOpenAlert}>
                Open Alert
            </button>
        </div>
    );
}