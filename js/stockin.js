const sidebar = document.getElementById("sidebar");
const hoverZone = document.getElementById("hover-zone");

// Show sidebar when hovering left side
hoverZone.addEventListener("mouseenter", () => {
  sidebar.classList.add("show");
});

// Hide sidebar when mouse leaves
sidebar.addEventListener("mouseleave", () => {
  sidebar.classList.remove("show");
});
