document.addEventListener("DOMContentLoaded", function () {
  const btn = document.getElementById("emailBtn");
  const form = document.getElementById("emailForm");

  btn.addEventListener("click", function () {
    if (form.style.display === "none") {
      form.style.display = "block";
    } else {
      form.style.display = "none";
    }
  });
});
