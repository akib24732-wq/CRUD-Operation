// read.js - Handle Read Operations

let bioDataReaderInstance = null;

class BioDataRead {
    constructor() {
        this.bioDataContainer = document.getElementById('bioDataContainer');
        this.searchBtn = document.getElementById('searchBtn');
        this.searchInput = document.getElementById('searchInput');
        bioDataReaderInstance = this;
        this.initEventListeners();
        this.loadAllBioData();
    }

    initEventListeners() {
        if (this.searchBtn) {
            this.searchBtn.addEventListener('click', () => this.searchBioData());
        }
        if (this.searchInput) {
            this.searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.searchBioData();
            });
        }
    }

    loadAllBioData() {
        fetch('read.php')
            .then(response => response.json())
            .then(result => {
                if (result.success && result.data.length > 0) {
                    this.displayBioData(result.data);
                } else {
                    this.bioDataContainer.innerHTML = '<p>No biodata found.</p>';
                }
            })
            .catch(error => {
                console.error('Error:', error);
                this.bioDataContainer.innerHTML = '<p>Error loading biodata.</p>';
            });
    }

    searchBioData() {
        const searchId = this.searchInput.value.trim();
        
        if (!searchId) {
            this.loadAllBioData();
            return;
        }

        fetch(`read.php?id=${searchId}`)
            .then(response => response.json())
            .then(result => {
                if (result.success) {
                    this.displaySingleBioData(result.data);
                } else {
                    alert(result.message);
                    this.bioDataContainer.innerHTML = '<p>Biodata not found.</p>';
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('Error searching biodata.');
            });
    }

    displayBioData(bioDataList) {
        if (bioDataList.length === 0) {
            this.bioDataContainer.innerHTML = '<p>No biodata records found.</p>';
            return;
        }

        let html = '<table class="table">';
        html += '<thead><tr><th>ID</th><th>Name</th><th>Gender</th><th>Occupation</th><th>Email</th><th>Actions</th></tr></thead>';
        html += '<tbody>';

        bioDataList.forEach(bio => {
            html += `<tr>
                <td>${bio.id}</td>
                <td>${bio.first_name} ${bio.last_name}</td>
                <td>${bio.gender}</td>
                <td>${bio.occupation}</td>
                <td>${bio.email}</td>
                <td>
                    <button class="btn-view" onclick="viewBioData(${bio.id})">View</button>
                    <button class="btn-edit" onclick="editBioData(${bio.id})">Edit</button>
                    <button class="btn-delete" onclick="deleteBioData(${bio.id})">Delete</button>
                </td>
            </tr>`;
        });

        html += '</tbody></table>';
        this.bioDataContainer.innerHTML = html;
    }

    displaySingleBioData(bio) {
        let html = `<div class="biodata-details">
            <h3>${bio.first_name} ${bio.last_name}</h3>
            <p><strong>Gender:</strong> ${bio.gender}</p>
            <p><strong>Date of Birth:</strong> ${bio.date_of_birth}</p>
            <p><strong>Height:</strong> ${bio.height}</p>
            <p><strong>Religion:</strong> ${bio.religion}</p>
            <p><strong>Occupation:</strong> ${bio.occupation}</p>
            <p><strong>Education:</strong> ${bio.education}</p>
            <p><strong>Income:</strong> ${bio.income}</p>
            <p><strong>Father:</strong> ${bio.father_name}</p>
            <p><strong>Mother:</strong> ${bio.mother_name}</p>
            <p><strong>Address:</strong> ${bio.address}</p>
            <p><strong>Country:</strong> ${bio.country}</p>
            <p><strong>Phone:</strong> ${bio.phone}</p>
            <p><strong>Email:</strong> ${bio.email}</p>
            <p><strong>About:</strong> ${bio.about_self}</p>
            <p><strong>Hobbies:</strong> ${bio.hobbies}</p>
            <p><strong>Looking For:</strong> ${bio.looking_for}</p>
            <div class="actions">
                <button class="btn-edit" onclick="editBioData(${bio.id})">Edit</button>
                <button class="btn-delete" onclick="deleteBioData(${bio.id})">Delete</button>
                <button class="btn-back" onclick="viewAllBioData()">Back to List</button>
            </div>
        </div>`;
        this.bioDataContainer.innerHTML = html;
    }
}

function viewBioData(id) {
    fetch(`read.php?id=${id}`)
        .then(response => response.json())
        .then(result => {
            if (result.success) {
                if (bioDataReaderInstance) {
                    bioDataReaderInstance.displaySingleBioData(result.data);
                }
            } else {
                alert('Error loading biodata');
            }
        })
        .catch(error => {
            console.error('Error:', error);
            alert('Error loading biodata.');
        });
}

function viewAllBioData() {
    if (bioDataReaderInstance) {
        bioDataReaderInstance.loadAllBioData();
    }
}

function editBioData(id) {
    window.location.href = `update.html?id=${id}`;
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    new BioDataRead();
});
