const memberList = document.getElementById("memberList");

function addMember() {
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const membership = document.getElementById("membership").value;

  if (name === "" || age === "" || membership === "") {
    alert("Please fill all fields");
    return;
  }

  const row = document.createElement("tr");

  row.innerHTML = `
    <td>${name}</td>
    <td>${age}</td>
    <td>${membership}</td>
    <td><button onclick="deleteMember(this)">Delete</button></td>
  `;

  memberList.appendChild(row);

  document.getElementById("name").value = "";
  document.getElementById("age").value = "";
  document.getElementById("membership").value = "";
}

function deleteMember(button) {
  button.parentElement.parentElement.remove();
}
