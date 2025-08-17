let currentFriends = [];

function addFriend() {
  const input = document.getElementById("friend");
  const name = input.value.trim();

  if (!name) {
    alert("Please enter a valid name");
    return;
  }

  clearList("result");        
  currentFriends.push(name); 
  renderList("listFriend", currentFriends);
  input.value = ""; 
}

function sortFriend() {
  if (currentFriends.length === 0) {
    alert("No friends in the list");
    return;
  }

  clearAll();

  const friend = chooseFriend();
  renderList("result", [`The secret friend is ${friend}`]);
  currentFriends = []; 
}

function renderList(listId, items) {
  const list = document.getElementById(listId);
  list.innerHTML = "";
  items.forEach(item => {
    const li = document.createElement("li");
    li.textContent = item;
    list.appendChild(li);
  });
}

function clearList(listId) {
  document.getElementById(listId).innerHTML = "";
}

function clearAll() {
  clearList("listFriend");
  clearList("result");
}

function chooseFriend() {
  const randomIndex = Math.floor(Math.random() * currentFriends.length);
  return currentFriends[randomIndex];
}
