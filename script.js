// Application data structure
let applications = [];

const applicationForm = document.getElementById('applicationForm');
const applicationsBody = document.getElementById('applicationsBody');
const noApplicationsMessage = document.getElementById('noApplicationsMessage');
const applicationsTable = document.getElementById('applicationsTable');

const totalApplicationsEl = document.getElementById('totalApplications');
const totalInterviewsEl = document.getElementById('totalInterviews');
const totalOffersEl = document.getElementById('totalOffers');
const totalRejectionsEl = document.getElementById('totalRejections');

document.addEventListener('DOMContentLoaded', startApp);

function startApp()
{
    loadApplications();
    renderApplications();
    updateSummary();
    document.getElementById('appliedDate').valueAsDate = new Date();
}

function loadApplications()
{
    let data = localStorage.getItem('placementApplications');
    if (data)
    {
        applications = JSON.parse(data);
    }
}

function saveApplications()
{
    localStorage.setItem('placementApplications', JSON.stringify(applications));
}

applicationForm.addEventListener('submit', addApplication);

function addApplication(e)
{
    e.preventDefault();

    let companyName = document.getElementById('companyName').value.trim();
    let role = document.getElementById('role').value.trim();
    let stage = document.getElementById('stage').value;
    let result = document.getElementById('result').value;
    let appliedDate = document.getElementById('appliedDate').value;

    if (!companyName || !role || !stage || !result || !appliedDate)
    {
        alert('Please fill all required fields!');
        return;
    }

    let newApplication = {
        id: Date.now(),
        companyName: companyName,
        role: role,
        stage: stage,
        result: result,
        appliedDate: appliedDate
    };

    applications.push(newApplication);
    saveApplications();
    renderApplications();
    updateSummary();

    applicationForm.reset();
    document.getElementById('appliedDate').valueAsDate = new Date();

    alert('Application added successfully!');
}

function renderApplications()
{
    applicationsBody.innerHTML = '';

    if (applications.length === 0)
    {
        applicationsTable.style.display = 'none';
        noApplicationsMessage.style.display = 'flex';
        return;
    }

    applicationsTable.style.display = 'table';
    noApplicationsMessage.style.display = 'none';

    for (let i = 0; i < applications.length; i++)
        {
        let app = applications[i];
        let row = document.createElement('tr');

        let formattedDate = new Date(app.appliedDate).toLocaleDateString();

        row.innerHTML =
            `<td>${app.companyName}</td>
             <td>${app.role}</td>
             <td>${app.stage}</td>
             <td>${app.result}</td>
             <td>${formattedDate}</td>
             <td>
                <button onclick="deleteApplication(${app.id})">Delete</button>
             </td>`;

        applicationsBody.appendChild(row);
    }
}

function deleteApplication(id)
{
    if (confirm('Are you sure you want to delete?'))
        {
        applications = applications.filter(function(app)
        {
            return app.id !== id;
        });

        saveApplications();
        renderApplications();
        updateSummary();
        alert('Application deleted successfully!');
    }
}

function updateSummary()
{
    let totalApplications = applications.length;

    let totalInterviews = applications.filter(function(app)
    {
        return app.stage === 'Interview' || app.stage === 'Offer';
    }).length;

    let totalOffers = applications.filter(function(app)
    {
        return app.stage === 'Offer';
    }).length;

    let totalRejections = applications.filter(function(app)
    {
        return app.result === 'Rejected';
    }).length;

    totalApplicationsEl.textContent = totalApplications;
    totalInterviewsEl.textContent = totalInterviews;
    totalOffersEl.textContent = totalOffers;
    totalRejectionsEl.textContent = totalRejections;
}
