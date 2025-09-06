let employeeList = [];
let idCounter = 1;

function addEmployee() {
    const name = document.getElementById("name").value.trim();
    const profession = document.getElementById("profession").value.trim();
    const age = document.getElementById("age").value.trim();
    const message = document.getElementById("message");

    // validations
    if (!name || !profession || !age) {
        message.textContent = "Error : Please Make sure All the fields are filled before adding in an employee !";
        message.className = "message error";
        return;
    }

    const newEmployee = {
        id: idCounter,
        name: name,
        profession: profession,
        age: parseInt(age)
    };

    employeeList.push(newEmployee);
    idCounter++;

    // reset inputs
    document.getElementById("name").value = "";
    document.getElementById("profession").value = "";
    document.getElementById("age").value = "";

    message.textContent = "Success : Employee Added!";
    message.className = "message success";

    renderEmployees();
}

function renderEmployees() {
    const list = document.getElementById("employee-final-list");
    const count = document.getElementById("count");
    list.innerHTML = "";

    employeeList.forEach(emp => {
        const div = document.createElement("div");
        div.className = "employee-card";
        div.innerHTML = `
            <p>${emp.id}<b>Name:</b>${emp.name}  
            <b>Profession:</b>${emp.profession}<b>Age:</b>${emp.age}</p>
            <button class="delete-btn" onclick="deleteEmployee(${emp.id})">Delete User</button>
        `;
        list.appendChild(div);
    });

    count.textContent = employeeList.length;
}

function deleteEmployee(id) {
    employeeList = employeeList.filter(emp => emp.id !== id);
    renderEmployees();
}
