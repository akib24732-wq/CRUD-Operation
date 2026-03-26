// create.js - Handle Create Operations

class BioDataCreate {
    constructor() {
        this.form = document.getElementById('createForm');
        this.submitBtn = document.getElementById('submitBtn');
        this.initEventListeners();
    }

    initEventListeners() {
        if (this.form) {
            this.form.addEventListener('submit', (e) => this.handleSubmit(e));
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData(this.form);
        const data = Object.fromEntries(formData);

        this.submitBtn.disabled = true;
        this.submitBtn.textContent = 'Creating...';

        fetch('create.php', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        })
        .then(response => response.json())
        .then(result => {
            if (result.success) {
                alert('Biodata created successfully! ID: ' + result.id);
                this.form.reset();
                setTimeout(() => {
                    window.location.href = 'index.html';
                }, 1000);
            } else {
                alert('Error: ' + result.message);
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('An error occurred. Please try again.');
        })
        .finally(() => {
            this.submitBtn.disabled = false;
            this.submitBtn.textContent = 'Create Biodata';
        });
    }
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new BioDataCreate();
});
