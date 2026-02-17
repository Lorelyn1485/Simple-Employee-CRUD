document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("employee-form");
  const empId = document.getElementById("emp-id");
  const fname = document.getElementById("fname");
  const lname = document.getElementById("lname");
  const position = document.getElementById("position");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");

  const table = document.getElementById("employee-table");
  const search = document.getElementById("search");

  const formTitle = document.getElementById("form-title");
  const submitBtn = document.getElementById("submit-btn");
  const cancelBtn = document.getElementById("cancel-btn");
  const emptyMsg = document.getElementById("empty-msg");

  
  let employees = JSON.parse(localStorage.getItem("employees")) || [];

  function saveEmployees() {
    localStorage.setItem("employees", JSON.stringify(employees));
  }

  function resetForm() {
    empId.value = "";
    fname.value = "";
    lname.value = "";
    position.value = "";
    email.value = "";
    phone.value = "";

    formTitle.textContent = "Add Employee";
    submitBtn.textContent = "Add Employee";
    cancelBtn.classList.add("hidden");
  }

  function renderEmployees(filterText = "") {
    table.innerHTML = "";

    const filtered = employees.filter(emp => {
      const fullName = `${emp.fname} ${emp.lname}`.toLowerCase();
      return (
        fullName.includes(filterText.toLowerCase()) ||
        emp.position.toLowerCase().includes(filterText.toLowerCase())
      );
    });

    if (filtered.length === 0) {
      emptyMsg.style.display = "block";
    } else {
      emptyMsg.style.display = "none";
    }

    filtered.forEach((emp, index) => {
      const row = document.createElement("tr");

      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${emp.fname} ${emp.lname}</td>
        <td>${emp.position}</td>
        <td>${emp.email}</td>
        <td>${emp.phone}</td>
        <td class="actions">
          <button class="btn primary" onclick="editEmployee('${emp.id}')">Edit</button>
          <button class="btn danger" onclick="deleteEmployee('${emp.id}')">Delete</button>
        </td>
      `;

      table.appendChild(row);
    });
  }

phone.addEventListener("input", () => {
  
phone.value = phone.value.replace(/\D/g, "");

  if (phone.value.length > 11) {
    phone.value = phone.value.slice(0, 11);
  }
});
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const newEmployee = {
      id: empId.value || crypto.randomUUID(),
      fname: fname.value.trim(),
      lname: lname.value.trim(),
      position: position.value.trim(),
      email: email.value.trim(),
      email: email.value.trim(),
      phone: phone.value.trim(),
    };

    if (!newEmployee.fname || !newEmployee.lname || !newEmployee.position || !newEmployee.email || !newEmployee.phone) {
      alert("Please fill out all fields.");
      return;
    }

    if (empId.value) {
    
      employees = employees.map(emp => (emp.id === empId.value ? newEmployee : emp));
      alert("Employee updated!");
    } else {
     
      employees.push(newEmployee);
      alert("Employee added!");
    }

    saveEmployees();
    renderEmployees(search.value);
    resetForm();
  });

  // Search
  search.addEventListener("input", () => {
    renderEmployees(search.value);
  });

  // Cancel edit
  cancelBtn.addEventListener("click", () => {
    resetForm();
  });

  // Global functions for buttons
  window.editEmployee = (id) => {
    const emp = employees.find(e => e.id === id);
    if (!emp) return;

    empId.value = emp.id;
    fname.value = emp.fname;
    lname.value = emp.lname;
    position.value = emp.position;
    email.value = emp.email;
    phone.value = emp.phone;


    formTitle.textContent = "Edit Employee";
    submitBtn.textContent = "Update Employee";
    cancelBtn.classList.remove("hidden");
  };

  window.deleteEmployee = (id) => {
    const confirmDelete = confirm("Are you sure you want to delete this employee?");
    if (!confirmDelete) return;

    employees = employees.filter(emp => emp.id !== id);
    saveEmployees();
    renderEmployees(search.value);
  };


  renderEmployees();
});
