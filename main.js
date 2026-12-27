// Job title shown on the homepage and in the Experience section.
// To change it later (for example to "Field Investigator"), edit only this line.
const ROLE = "Research Assistant & Field Investigator";
document.querySelectorAll("[data-role]").forEach(function (el) { el.textContent = ROLE; });

// Mobile menu
var btn = document.querySelector(".menu");
var nav = document.getElementById("links");
btn.addEventListener("click", function () {
  var open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
});
nav.addEventListener("click", function (e) {
  if (e.target.tagName === "A") { nav.classList.remove("open"); btn.setAttribute("aria-expanded", "false"); }
});

// Highlight the nav link of the section in view
var links = nav.querySelectorAll("a");
if ("IntersectionObserver" in window) {
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) {
        links.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + en.target.id); });
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  document.querySelectorAll("main section[id]").forEach(function (s) { io.observe(s); });
}
