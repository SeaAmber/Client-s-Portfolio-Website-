const readMore = document.getElementById('readMoreBtn');
const viewBtn = document.getElementById('viewBtn');
const navMenu = document.getElementById('navMenu');
const navToggle  = document.getElementById('nav-toggle');
const siteNav = document.getElementById('site-nav');


if(readMore) {
readMore.addEventListener("click", () => {
    window.location.href = 'about.html';
})
}

if(viewBtn) {
viewBtn.addEventListener("click", () => {
    window.location.href = 'timeline.html';
})
}

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('open')
  document.querySelector('.site-nav').classList.toggle('active');

})





const currentPage = window.location.pathname.split("/").pop();

document.querySelectorAll("nav a").forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});



