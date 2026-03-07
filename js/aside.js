const menuBtn = document.getElementById("menu-btn");
const body = document.body;
const sidebar = document.getElementById("sidebar");

menuBtn.addEventListener("click", (e) => {
    e.stopPropagation(); 
    body.classList.toggle("sidebar-open");
});

document.addEventListener("click", (e) => {
    if(body.classList.contains("sidebar-open") &&
       !sidebar.contains(e.target) &&
       e.target !== menuBtn) {
        body.classList.remove("sidebar-open");
    }
});