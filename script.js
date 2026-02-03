// 1. Mock Data (Simulating a database)
const studentsData = [
    { id: 1, name: "Alice Johnson", subject: "Math", marks: 85 },
    { id: 2, name: "Bob Smith", subject: "Science", marks: 72 },
    { id: 3, name: "Charlie Brown", subject: "History", marks: 90 },
    { id: 4, name: "Diana Prince", subject: "Math", marks: 65 },
    { id: 5, name: "Evan Wright", subject: "Science", marks: 88 },
    { id: 6, name: "Fiona Gallagher", subject: "Math", marks: 95 },
    { id: 7, name: "George King", subject: "History", marks: 78 }
];

// State to hold selected students
let studyGroup = [];

// DOM Elements
const tableBody = document.getElementById('studentTableBody');
const searchInput = document.getElementById('searchInput');
const groupList = document.getElementById('studyGroupList');
const totalCountEl = document.getElementById('totalCount');
const avgMarksEl = document.getElementById('averageMarks');

// 2. Initialize Dashboard
function init() {
    renderTable(studentsData);
}

// 3. Render Student Table
function renderTable(data) {
    tableBody.innerHTML = ""; // Clear current rows

    data.forEach(student => {
        const row = document.createElement('tr');
        
        // Check if student is already in group to disable button
        const isAdded = studyGroup.some(s => s.id === student.id);
        
        row.innerHTML = `
            <td>${student.id}</td>
            <td>${student.name}</td>
            <td>${student.subject}</td>
            <td>${student.marks}</td>
            <td>
                <button 
                    class="add-btn" 
                    onclick="addToGroup(${student.id})" 
                    ${isAdded ? 'disabled' : ''}>
                    ${isAdded ? 'Added' : 'Add +'}
                </button>
            </td>
        `;
        tableBody.appendChild(row);
    });
}

// 4. Search / Filter Function
function filterStudents() {
    const query = searchInput.value.toLowerCase();
    const filteredData = studentsData.filter(student => 
        student.name.toLowerCase().includes(query)
    );
    renderTable(filteredData);
}

// 5. Add Student to Study Group
function addToGroup(id) {
    const student = studentsData.find(s => s.id === id);
    
    // Prevent duplicates (though button disable handles this too)
    if (!studyGroup.some(s => s.id === id)) {
        studyGroup.push(student);
        updateGroupUI();
        renderTable(studentsData); // Re-render table to update button state
    }
}

// 6. Remove Student from Study Group
function removeFromGroup(id) {
    studyGroup = studyGroup.filter(s => s.id !== id);
    updateGroupUI();
    renderTable(studentsData); // Re-render to enable "Add" button again
}

// 7. Update Study Group UI & Stats
function updateGroupUI() {
    // Clear list
    groupList.innerHTML = "";

    if (studyGroup.length === 0) {
        groupList.innerHTML = '<li class="empty-msg">No students added yet.</li>';
        totalCountEl.innerText = "0";
        avgMarksEl.innerText = "0";
        return;
    }

    // Render list items
    studyGroup.forEach(student => {
        const li = document.createElement('li');
        li.innerHTML = `
            <span><b>${student.name}</b> (${student.marks})</span>
            <button class="remove-btn" onclick="removeFromGroup(${student.id})">X</button>
        `;
        groupList.appendChild(li);
    });

    // Calculate Stats
    const totalStudents = studyGroup.length;
    const totalMarks = studyGroup.reduce((sum, s) => sum + s.marks, 0);
    const average = (totalMarks / totalStudents).toFixed(1);

    // Update Stats on Screen
    totalCountEl.innerText = totalStudents;
    avgMarksEl.innerText = average;
}

// Run initialization
init();