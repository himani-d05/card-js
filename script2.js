const container = document.querySelector(".container");
const toggle = document.querySelector(".toggle");

toggle.addEventListener('click', function() {
    const isDark = container.classList.toggle("dark"); 
    if (isDark) {
        toggle.firstElementChild.className = "far fa-moon";
    } else {
        toggle.firstElementChild.className = "far fa-sun";
    }
});


