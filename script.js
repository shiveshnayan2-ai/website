const links = document.querySelectorAll(".nav ul li a");

links.forEach(link => {
    link.addEventListener("click", function() {
        links.forEach(a => a.classList.remove("active"));
        this.classList.add("active");
    });
});
