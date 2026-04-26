document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("mainForm");
    const tableBody = document.querySelector("#formTable tbody");
    const searchInput = document.getElementById("searchInput");
    const searchColumn = document.getElementById("searchColumn");
    const searchBtn = document.getElementById("searchBtn");
    const toggleBtn = document.getElementById("themeToggle");
    const paginationContainer = document.getElementById("pagination");

    let editIndex = null;
    let sortColumn = null;
    let currentPage = 1;
    let rowsPerPage = 5;
    let sortDirection = "asc";

    // Initialize Data
    loadData();

    // ========================= Validation Functions
    function showError(fieldName, message) {
        const error = document.getElementById(fieldName + "Error");
        const input = document.getElementsByName(fieldName)[0];
        if (error) { error.innerText = message; error.style.display = "block"; }
        if (input) { input.classList.add("error-border"); }
    }

    function hideError(fieldName) {
        const error = document.getElementById(fieldName + "Error");
        const input = document.getElementsByName(fieldName)[0];
        if (error) { error.style.display = "none"; }
        if (input) { input.classList.remove("error-border"); }
    }

    function scrollToField(field) {
  field.scrollIntoView({
    behavior: "smooth",
    block: "center"
  });

  field.focus();

  field.classList.add("error-border");

  setTimeout(() => {
    field.classList.remove("error-border");
  }, 1500);
}

    // ========================= Theme Toggle
    if (localStorage.getItem("theme") === "dark") document.body.classList.add("dark-mode");

    toggleBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        localStorage.setItem("theme", document.body.classList.contains("dark-mode") ? "dark" : "light");
    });

    // ========================= Search Logic
    searchBtn.addEventListener("click", filterData);
    searchInput.addEventListener("input", filterData);

    searchColumn.addEventListener("change", function () {
    filterData();
    toggleColumnView(this.value);
});

    function filterData() {
        const text = searchInput.value.toLowerCase();
        const column = searchColumn.value;
        let data = JSON.parse(localStorage.getItem("formData")) || [];

        let filtered = data.filter((item) => {
            if (column === "all") {
                return Object.values(item).some(val => String(val).toLowerCase().includes(text));
            } else {
                return String(item[column]).toLowerCase().includes(text);
            }
        });

        currentPage = 1; 
        renderTable(filtered);
        toggleColumnView(searchColumn.value);// column view control
    }

    // ========================= Sorting
    document.querySelectorAll("#formTable th").forEach(header => {
        header.addEventListener("click", function () {
            const col = this.getAttribute("data-col");
            if (!col) return;
            sortDirection = (sortColumn === col && sortDirection === "asc") ? "desc" : "asc";
            sortColumn = col;
            loadData();
        });
    });

    // ========================= Submit (Add/Edit)
    form.addEventListener("submit", function (e) {
        e.preventDefault();
        let isValid = true;
        let firstInvalidField = null;



        // NAME
  if (form.name.value.trim() === "") {
    showError("name", "Name is required");
    form.name.classList.add("error-border");
    if (!firstInvalidField) firstInvalidField = form.name;
    isValid = false;
  } else {
    hideError("name");
    form.name.classList.remove("error-border");
  }

  // DEPARTMENT (radio)
  const dept = form.querySelector('input[name="class"]:checked');
  if (!dept) {
    showError("class", "Select Department");
    document.querySelectorAll('input[name="class"]').forEach(r => {
      r.classList.add("error-border");
    });
    if (!firstInvalidField) firstInvalidField = document.querySelector('input[name="class"]');
    isValid = false;
  } else {
    hideError("class");
    document.querySelectorAll('input[name="class"]').forEach(r => {
      r.classList.remove("error-border");
    });
  }

  // FACEBOOK
  if (form.facebook.value.trim() === "") {
    showError("facebook", "Facebook required");
    form.facebook.classList.add("error-border");
    if (!firstInvalidField) firstInvalidField = form.facebook;
    isValid = false;
  } else {
    hideError("facebook");
    form.facebook.classList.remove("error-border");
  }

  // PHONE
  if (form.phone.value.trim() === "") {
    showError("phone", "Phone required");
    form.phone.classList.add("error-border");
    if (!firstInvalidField) firstInvalidField = form.phone;
    isValid = false;
  } else {
    hideError("phone");
    form.phone.classList.remove("error-border");
  }

  // ADDRESS
  if (form.address.value.trim() === "") {
    showError("address", "Address required");
    form.address.classList.add("error-border");
    if (!firstInvalidField) firstInvalidField = form.address;
    isValid = false;
  } else {
    hideError("address");
    form.address.classList.remove("error-border");
  }

  // DISCORD
  const discord = form.querySelector('input[name="Discord"]:checked');
  if (!discord) {
    showError("Discord", "Select option");
    document.querySelectorAll('input[name="Discord"]').forEach(r => {
      r.classList.add("error-border");
    });
    if (!firstInvalidField) firstInvalidField = document.querySelector('input[name="Discord"]');
    isValid = false;
  } else {
    hideError("Discord");
    document.querySelectorAll('input[name="Discord"]').forEach(r => {
      r.classList.remove("error-border");
    });
  }

  // EMAIL
  if (form.email.value.trim() === "") {
    showError("email", "Email required");
    form.email.classList.add("error-border");
    if (!firstInvalidField) firstInvalidField = form.email;
    isValid = false;
  } else {
    hideError("email");
    form.email.classList.remove("error-border");
  }

  // DIVISION
  if (form.Division.value === "") {
    showError("Division", "Select Division");
    form.Division.classList.add("error-border");
    if (!firstInvalidField) firstInvalidField = form.Division;
    isValid = false;
  } else {
    hideError("Division");
    form.Division.classList.remove("error-border");
  }

  // 🔥 FINAL CHECK
  if (!isValid) {
    scrollToField(firstInvalidField); // শুধু প্রথম error এ scroll
    return;
  }
        



        ["name", "facebook", "phone", "address", "email", "Division"].forEach(field => {
            if (form[field].value.trim() === "") { showError(field, "Required!"); isValid = false; }
            else hideError(field);
        });

        // Department validation (radio)
        const deptGroup = document.querySelectorAll('input[name="class"]');

        if (!form.querySelector('input[name="class"]:checked')) {
            showError("class", "Required!");

                deptGroup.forEach(r => {
                     r.parentElement.classList.add("radio-error");
        });

              isValid = false;
        } else {
            hideError("class");

          deptGroup.forEach(r => {
            r.parentElement.classList.remove("radio-error");
        });
        }

        // Discord validation (radio)
        const discordGroup = document.querySelectorAll('input[name="Discord"]');

        if (!form.querySelector('input[name="Discord"]:checked')) {
                showError("Discord", "Required!");

           discordGroup.forEach(r => {
              r.parentElement.classList.add("radio-error");
                });

            isValid = false;
            } else {
             hideError("Discord");

             discordGroup.forEach(r => {
           r.parentElement.classList.remove("radio-error");
                });
          }



        if (!isValid) return;

        const newData = {
            name: form.name.value,
            department: form.querySelector('input[name="class"]:checked').value,
            facebook: form.facebook.value,
            phone: form.phone.value,
            address: form.address.value,
            email: form.email.value,
            division: form.Division.value,
            discord: form.querySelector('input[name="Discord"]:checked').value === "হ্যাঁ",
        };

        let data = JSON.parse(localStorage.getItem("formData")) || [];
        if (editIndex !== null) { data[editIndex] = newData; editIndex = null; }
        else { data.push(newData); }

        localStorage.setItem("formData", JSON.stringify(data));
        form.reset();
        loadData();
    });

    // ========================= Render Functions
    function renderTable(data) {
        if (sortColumn) {
            data.sort((a, b) => {
                let A = String(a[sortColumn]).toLowerCase();
                let B = String(b[sortColumn]).toLowerCase();
                return sortDirection === "asc" ? A.localeCompare(B) : B.localeCompare(A);
            });
        }

        const start = (currentPage - 1) * rowsPerPage;
        const paginatedData = data.slice(start, start + rowsPerPage);
        tableBody.innerHTML = "";

        paginatedData.forEach((d, i) => {
            const realIndex = start + i;
            const row = document.createElement("tr");
            row.innerHTML = `
                <td>${highlight(d.name)}</td>
                <td>${d.department}</td>
                <td>${d.facebook}</td>
                <td>${d.phone}</td>
                <td>${d.address}</td>
                <td>${d.discord ? "Yes" : "No"}</td>
                <td>${highlight(d.email)}</td>
                <td>${d.division}</td>
                <td>
                    <button onclick="editData(${realIndex})">Edit</button>
                    <button onclick="deleteData(${realIndex})">Delete</button>
                </td>`;
            tableBody.appendChild(row);
        });
        renderPagination(data.length);
    }

  
  // ========================= Render collom hide Functions
  function toggleColumnView(column) {

  const headers = document.querySelectorAll("#formTable th");
  const rows = document.querySelectorAll("#formTable tbody tr");

  headers.forEach((th, index) => {
    const colName = th.dataset.col;

    // 👉 action column always show
    if (column === "all" || colName === column || colName === "action") {
      th.style.display = "";
    } else {
      th.style.display = "none";
    }
  });

  rows.forEach(row => {
    const cells = row.querySelectorAll("td");

    cells.forEach((td, index) => {
      const colName = headers[index].dataset.col;

      if (column === "all" || colName === column || colName === "action") {
        td.style.display = "";
      } else {
        td.style.display = "none";
      }
    });
  });
}

// ========================= Render Pagination Functions
    function renderPagination(totalRows) {
        const totalPages = Math.ceil(totalRows / rowsPerPage);
        paginationContainer.innerHTML = "";
        for (let i = 1; i <= totalPages; i++) {
            const btn = document.createElement("button");
            btn.innerText = i;
            if (i === currentPage) { btn.style.background = "blue"; btn.style.color = "white"; }
            btn.onclick = () => { currentPage = i; loadData(); };
            paginationContainer.appendChild(btn);
        }
    }

    function highlight(text) {
        const searchTerm = searchInput.value.trim();
        if (!searchTerm) return text;
        const regex = new RegExp(`(${searchTerm})`, "gi");
        return String(text).replace(regex, `<mark>$1</mark>`);
    }

    function loadData() {
        let data = JSON.parse(localStorage.getItem("formData")) || [];
        renderTable(data);
         toggleColumnView(searchColumn.value);// column view control
    }

    // ========================= Global Functions
    window.editData = function (index) {
        const data = JSON.parse(localStorage.getItem("formData"));
        const item = data[index];
        form.name.value = item.name;
        form.facebook.value = item.facebook;
        form.phone.value = item.phone;
        form.address.value = item.address;
        form.email.value = item.email;
        form.Division.value = item.division;
        document.querySelectorAll('input[name="class"]').forEach(r => r.checked = r.value === item.department);
        document.querySelectorAll('input[name="Discord"]').forEach(r => r.checked = (item.discord ? r.value === "হ্যাঁ" : r.value === "না"));
        editIndex = index;

          window.scrollTo({
            top: 0,
            behavior: "smooth"
  });



    };

    window.deleteData = function (index) {
        if (confirm("Delete?")) {
            let data = JSON.parse(localStorage.getItem("formData"));
            data.splice(index, 1);
            localStorage.setItem("formData", JSON.stringify(data));
            loadData();
        }
    };
});