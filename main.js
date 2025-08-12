(function () {
  const form = document.getElementById('entry-form');
  const tableBody = document.getElementById('table-body');
  const search = document.getElementById('search');
  const nameInput = document.getElementById('name');
  const descriptionInput = document.getElementById('description');
  const categoryInput = document.getElementById('category');

  let entries = JSON.parse(localStorage.getItem('entries')) || [];

  renderTable(entries);

  function saveEntry(entry) {
    entries.push(entry);
    localStorage.setItem('entries', JSON.stringify(entries));
    renderTable(entries);
    setTimeout(() => {
      alert('Entry saved successfully!');
    }, 300);
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();
    const description = descriptionInput.value.trim();
    const category = categoryInput.value.trim();

    if (name && description && category) {
      saveEntry({ name, description, category });
      form.reset();
    } else {
      alert("Please fill all fields");
    }
  });

  search.addEventListener('input', function () {
    const query = this.value.toLowerCase();
    const filtered = entries.filter(entry =>
      entry.name.toLowerCase().includes(query) ||
      entry.category.toLowerCase().includes(query)
    );
    renderTable(filtered);
  });

  function renderTable(data) {
    tableBody.innerHTML = '';

    data.forEach((entry, index) => {
      const row = document.createElement('tr');

      row.innerHTML = `
        <td>${index + 1}</td>
        <td>${entry.name}</td>
        <td>${entry.description}</td>
        <td>${entry.category}</td>
        <td>
          <button class="action-btn add-btn" onclick="addEntry(${index})">Add</button>
          <button class="action-btn delete-btn" onclick="deleteEntry(${index})">Delete</button>
        </td>
      `;

      tableBody.appendChild(row);
    });
  }

  window.deleteEntry = function (index) {
    entries.splice(index, 1);
    localStorage.setItem('entries', JSON.stringify(entries));
    renderTable(entries);
  };

  window.addEntry = function (index) {
    const newEntry = { ...entries[index] }; // copy data
    entries.push(newEntry); // Add 
    localStorage.setItem('entries', JSON.stringify(entries));
    renderTable(entries);
  };
})();