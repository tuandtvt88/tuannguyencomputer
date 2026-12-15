document.addEventListener("DOMContentLoaded", function () {
  var dropbtn = document.querySelector(".dropbtn");
  var dropdownContent = document.querySelector(".dropdown-content");

  if (dropbtn && dropdownContent) {
    dropbtn.addEventListener("click", function (e) {
      e.stopPropagation();
      dropdownContent.classList.toggle("show");
    });

    document.addEventListener("click", function (e) {
      if (!dropdownContent.contains(e.target) && e.target !== dropbtn) {
        dropdownContent.classList.remove("show");
      }
    });
  }

  var currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".dropdown-content a").forEach(function (link) {
    var href = link.getAttribute("href");
    if (href === currentPage) {
      link.classList.add("active");
    }
  });
});
