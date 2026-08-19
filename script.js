const dropdowns = document.querySelectorAll(".dropdown");

// Toggle each dropdown on button click
 dropdowns.forEach((dropdown) => {
  const button = dropdown.querySelector(".drop-btn");

  button.addEventListener("click", (event) => {
    event.stopPropagation();
    dropdown.classList.toggle("active");
  });
});

// Close all dropdowns when clicking outside
 document.addEventListener("click", () => {
  dropdowns.forEach((dropdown) => dropdown.classList.remove("active"));
});