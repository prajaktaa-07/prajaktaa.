'use strict';

// ------------------------------
// Element Toggle Function
// ------------------------------
const elementToggleFunc = function (elem) {
  elem.classList.toggle("active");
}

// ------------------------------
// Sidebar Toggle
// ------------------------------
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");

if (sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    elementToggleFunc(sidebar);
  });
}


// ------------------------------
// Custom Select / Filter
// ------------------------------
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-select-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

if (select) {
  select.addEventListener("click", function () {
    elementToggleFunc(this);
  });
}

selectItems.forEach(item => {
  item.addEventListener("click", function () {
    const selectedValue = this.innerText.toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText;
    elementToggleFunc(select);
    filterFunc(selectedValue);
  });
});

const filterFunc = function (selectedValue) {
  filterItems.forEach(item => {
    if (selectedValue === "all" || selectedValue === item.dataset.category) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

let lastClickedBtn = filterBtn[0];
filterBtn.forEach(btn => {
  btn.addEventListener("click", function () {
    const selectedValue = this.innerText.toLowerCase();
    if (selectValue) selectValue.innerText = this.innerText;
    filterFunc(selectedValue);

    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
});



'use strict';

// ------------------------------
// Page Navigation including Resume & Projects
// ------------------------------
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

navigationLinks.forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault(); // prevent default anchor behavior

    const targetPage = link.dataset.page.trim().toLowerCase(); // normalize

    // Show the target page, hide others
    pages.forEach((page) => {
      page.classList.toggle("active", page.dataset.page.trim().toLowerCase() === targetPage);
    });

    // Highlight the clicked navbar link
    navigationLinks.forEach((navLink) => {
      navLink.classList.toggle("active", navLink === link);
    });

    window.scrollTo(0, 0);
  });
});
