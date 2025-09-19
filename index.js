document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const sideMenu = document.getElementById("sideMenu");
  const closeBtn = document.getElementById("closeBtn");

  hamburger.addEventListener("click", () => {
    sideMenu.classList.add("active");
  });

  closeBtn.addEventListener("click", () => {
    sideMenu.classList.remove("active");
  });
});


// Elements
const searchIcon = document.querySelector('.search-box i'); // search icon
const searchDrawer = document.getElementById('searchDrawer');
const searchClose = document.getElementById('searchClose');
const searchInput = document.getElementById('searchInput');
const searchResults = document.getElementById('searchResults');
const allResults = searchResults.querySelectorAll('li');

// Open Search Drawer
searchIcon.addEventListener('click', () => {
  searchDrawer.classList.add('active');
  searchInput.focus();
});

// Close Search Drawer
searchClose.addEventListener('click', () => {
  searchDrawer.classList.remove('active');
  searchInput.value = "";
  allResults.forEach(li => li.style.display = "block"); // reset
});

// Filter Results
searchInput.addEventListener('input', () => {
  const query = searchInput.value.toLowerCase();
  allResults.forEach(li => {
    const name = li.dataset.name.toLowerCase();
    li.style.display = name.includes(query) ? "block" : "none";
  });
});


// Elements
const userIcon = document.querySelector(".fa-user");
const loginModal = document.getElementById("loginModal");
const closeLogin = document.getElementById("closeLogin");

// Open modal when user icon clicked
userIcon.addEventListener("click", () => {
  loginModal.style.display = "flex";
});

// Close modal
closeLogin.addEventListener("click", () => {
  loginModal.style.display = "none";
});

// Close on outside click
window.addEventListener("click", (e) => {
  if (e.target === loginModal) {
    loginModal.style.display = "none";
  }
});
