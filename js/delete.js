// delete.js - Handle Delete Operations

class BioDataDelete {
    static deleteBioData(id) {
        const confirmDelete = confirm('Are you sure you want to delete this biodata? This action cannot be undone.');
        
        if (!confirmDelete) {
            return;
        }

        fetch('delete.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ id: id })
        })
        .then(response => response.json())
        .then(result => {
            if (result.success) {
                alert('Biodata deleted successfully!');
                // Reload the page or redirect to list
                location.reload();
            } else {
                alert('Error: ' + result.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('An error occurred while deleting. Please try again.');
        });
    }
}

// Global delete function for inline onclick handlers
function deleteBioData(id) {
    BioDataDelete.deleteBioData(id);
}
