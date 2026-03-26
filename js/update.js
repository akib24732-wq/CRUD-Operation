// update.js - Handle Update Operations

class BioDataUpdate {
    constructor() {
        this.form = document.getElementById('updateForm');
        this.updateBtn = document.getElementById('updateBtn');
        this.cancelBtn = document.getElementById('cancelBtn');
        this.bioId = new URLSearchParams(window.location.search).get('id');
        
        console.log('Update page loaded with ID:', this.bioId);
        
        if (!this.bioId) {
            alert('No ID provided. Redirecting...');
            window.location.href = 'index.html';
            return;
        }
        
        this.initEventListeners();
        this.loadBioData();
    }

    initEventListeners() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleUpdate(e));
        }
        if (this.cancelBtn) {
            this.cancelBtn.addEventListener('click', () => {
                window.location.href = 'index.html';
            });
        }
    }

    loadBioData() {
        fetch(`read.php?id=${this.bioId}`)
            .then(response => response.json())
            .then(result => {
                console.log('Fetch result:', result);
                if (result.success) {
                    this.populateForm(result.data);
                } else {
                    alert('Biodata not found: ' + result.message);
                    window.location.href = 'index.html';
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Error loading biodata: ' + error.message);
                window.location.href = 'index.html';
            });
    }

    populateForm(bio) {
        const fields = [
            'first_name', 'last_name', 'gender', 'date_of_birth', 'height',
            'religion', 'occupation', 'education', 'income',
            'father_name', 'mother_name', 'address', 'country',
            'phone', 'email', 'about_self', 'hobbies', 'looking_for'
        ];

        fields.forEach(field => {
            const input = document.getElementById(field);
            if (input) {
                input.value = bio[field] || '';
            }
        });

        document.getElementById('updateForm').style.display = 'block';
        console.log('Form populated successfully');
    }

    handleUpdate(e) {
        e.preventDefault();
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);
        data.id = this.bioId;

        console.log('Sending update:', data);

        this.updateBtn.disabled = true;
        this.updateBtn.textContent = 'Updating...';

        fetch('update.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            console.log('Update response:', result);
            if (result.success) {
                alert('Biodata updated successfully!');
                window.location.href = 'index.html';
            } else {
                alert('Error: ' + result.message);
                this.updateBtn.disabled = false;
                this.updateBtn.textContent = 'Update Biodata';
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('An error occurred. Please try again.');
            this.updateBtn.disabled = false;
            this.updateBtn.textContent = 'Update Biodata';
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new BioDataUpdate();
});

function editBioData(id) {
    window.location.href = `update.html?id=${id}`;
}
