// ✅ Protect Home page
const userStr = localStorage.getItem("cinecrick_user");
if (!userStr) {
  alert("Please register first!");
  window.location.href = "index.html";
} else {
  const user = JSON.parse(userStr);
  document.getElementById("userEmail").textContent = `Hello, ${user.email}`;
  document.getElementById("userInterest").textContent = user.interest;
  document.getElementById("userDob").textContent = user.dob;
}

// ✅ Menu data (7–8 options each)
const MENUS = {
  movies: ["Now Showing", "Upcoming", "Top Rated", "Genres", "Offers", "Near Me", "Trailers", "Reviews"],
  cricket: ["Live Matches", "Scores", "Schedule", "Teams", "Highlights", "Rankings", "Stats", "Grounds"],
  bookings: ["Ground Booking", "Movie Tickets", "My Bookings", "Cancel Booking", "Refund Status", "Payment Help", "Support", "Offers"],
  news: ["Sports News", "Film News", "Trending", "Interviews", "Reviews", "Rumors", "Match Reports", "Box Office"],
  account: ["Profile", "Settings", "Privacy", "Notifications", "Help Center", "Terms", "About", "Logout"]
};

// Elements
const navBtns = document.querySelectorAll(".nav-btn");
dropPanel.addEventListener("click", (e) => e.stopPropagation());
const dropTitle = document.getElementById("dropTitle");
dropSearch.addEventListener("click", (e) => e.stopPropagation());
dropSearch.addEventListener("keydown", (e) => e.stopPropagation());
const dropList = document.getElementById("dropList");
const closeDrop = document.getElementById("closeDrop");

// State
let activeMenuKey = null;

// Render dropdown list
function renderList(items) {
  dropList.innerHTML = "";
  items.forEach((txt) => {
    const div = document.createElement("div");
    div.className = "drop-item";
    div.textContent = txt;

    div.addEventListener("click", () => {
      // Example actions:
      if (txt === "Logout") logout();
      else alert(`You clicked: ${txt}`);
    });

    dropList.appendChild(div);
  });
}

function openMenu(key) {
  activeMenuKey = key;
  dropTitle.textContent = key.charAt(0).toUpperCase() + key.slice(1);
  dropSearch.value = "";
  renderList(MENUS[key]);

  dropPanel.classList.add("open");
  dropPanel.setAttribute("aria-hidden", "false");

  navBtns.forEach((b) => b.classList.toggle("active", b.dataset.menu === key));
}

function closeMenu() {
  activeMenuKey = null;
  dropPanel.classList.remove("open");
  dropPanel.setAttribute("aria-hidden", "true");
  navBtns.forEach((b) => b.classList.remove("active"));
}

// Click on navbar buttons
navBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const key = btn.dataset.menu;
    if (activeMenuKey === key) closeMenu();
    else openMenu(key);
  });
});

// Search filter
dropSearch.addEventListener("input", () => {
  if (!activeMenuKey) return;
  const q = dropSearch.value.trim().toLowerCase();
  const items = MENUS[activeMenuKey].filter((x) => x.toLowerCase().includes(q));
  renderList(items);
});

// Close button
closeDrop.addEventListener("click", (e) => {
  e.stopPropagation();
  closeMenu();
});

// Close dropdown if click outside
document.addEventListener("click", () => closeMenu());

// Logout (top dropdown + bottom button)
function logout() {
  localStorage.removeItem("cinecrick_user");
  window.location.href = "index.html";
}
document.getElementById("logoutBottom").addEventListener("click", logout);