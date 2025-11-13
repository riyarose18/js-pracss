let allProducts = [];

function renderTable(data, tableId) {
  const body = document.querySelector(`#${tableId} tbody`);
  body.innerHTML = "";
  data.forEach(p => {
    const row = document.createElement("tr");
    if (p.stock < 5) row.classList.add("low-stock");
    row.innerHTML = `
      <td>${p.id}</td>
      <td>${p.name}</td>
      <td>${p.category}</td>
      <td>${p.price}</td>
      <td>${p.stock}</td>
    `;
    body.appendChild(row);
  });
  console.log(`Displayed items in ${tableId}:`, data.length);
}

function filterAndSearch() {
  const category = document.getElementById("categoryFilter").value;
  const search = document.getElementById("searchBox").value.toLowerCase();
  const filtered = allProducts.filter(p =>
    (category === "All" || p.category === category) &&
    p.name.toLowerCase().includes(search)
  );
  renderTable(filtered, "fetchTable");
  renderTable(filtered, "jqueryTable");
}

document.getElementById("categoryFilter").addEventListener("change", filterAndSearch);
document.getElementById("searchBox").addEventListener("keyup", filterAndSearch);

fetch("products.json")
  .then(res => res.json())
  .then(data => {
    allProducts = data;
    renderTable(data, "fetchTable");
  });

$.getJSON("products.json", function(data) {
  renderTable(data, "jqueryTable");
});
