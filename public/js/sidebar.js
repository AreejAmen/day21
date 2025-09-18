let searchedFriend;

document.getElementById("search_btn").addEventListener("click", () => {
  searchedFriend = document.getElementById("search_input").value.trim();
  if (!searchedFriend) return;

  const searchedBox = document.querySelector(".searched_friend");
  const addBtn = document.getElementById("add_friend");
  const chatBtn = document.getElementById("chat_friend");
  const friends = [...document.querySelectorAll(".friend_name")].map(f => f.textContent);

  searchedBox.style.display = "block";
  document.getElementById("searched_friend").textContent = searchedFriend;

  // إخفاء الأزرار الأول
  addBtn.style.display = "none";
  chatBtn.style.display = "none";

  if (friends.includes(searchedFriend)) {
    chatBtn.style.display = "block";
    chatBtn.onclick = () => {
      openChatRoom(searchedFriend);
      searchedBox.style.display = "none";
    };
  } else {
    addBtn.style.display = "block";
    addBtn.onclick = () => {
      addFriend(searchedFriend);
      searchedBox.style.display = "none";
    };
  }
});

function addFriend(friendName) {
  fetch("http://127.0.0.1:3000/users/add-friend", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ friendName })
  })
    .then(res => res.json())
    .then(data => {
      alert(data.message.includes("added") ? "Friend added successfully" : data.message);
      if (data.message.includes("added")) document.getElementById("add_friend").style.display = "none";
    });
}

function openChatRoom(friend) {
  const chatRoom = document.querySelector(".chat_room");
  chatRoom.style.display = "block";
  document.querySelector("h2>span#user").textContent = friend;

  document.getElementById("sendBtn").onclick = () => {
    const message = document.getElementById("message").value.trim();
    if (!message) return;

    socket.emit("private-message", { to: friend, message });
    addMessage(`You ➡️ ${friend}: ${message}`);
    document.getElementById("message").value = "";
  };
}