
/* =========================
   1. SMOOTH SCROLL NAVBAR
========================= */

document.querySelectorAll('.nav-link').forEach(link => {

    link.addEventListener('click', function(e) {

        const targetId = this.getAttribute('href');

        // mos ndalo linket bosh (#)
        if(targetId && targetId.startsWith("#")) {
            e.preventDefault();

            const target = document.querySelector(targetId);

            if(target){
                window.scrollTo({
                    top: target.offsetTop - 70,
                    behavior: "smooth"
                });
            }
        }

    });

});


/* =========================
   2. CHANGING TITLE (fun effect)
========================= */

let titles = [
    "Pasticeri Bilbili 🍰",
    "Shija më e ëmbël 😋",
    "Fresh Cakes Daily 🎂"
];

let i = 0;

setInterval(() => {
    document.title = titles[i];
    i = (i + 1) % titles.length;
}, 3000);


/* =========================
   3. SCROLL ANIMATION (fade-in)
========================= */

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }

    });

}, {
    threshold: 0.1
});


document.querySelectorAll("section, .card").forEach(el => {

    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "0.6s ease";

    observer.observe(el);

});


/* =========================
   4. BACK TO TOP BUTTON
========================= */

const btn = document.createElement("button");

btn.innerHTML = "↑";
btn.style.position = "fixed";
btn.style.bottom = "20px";
btn.style.right = "20px";
btn.style.background = "#b84545";
btn.style.color = "white";
btn.style.border = "none";
btn.style.padding = "10px 15px";
btn.style.borderRadius = "50%";
btn.style.fontSize = "18px";
btn.style.cursor = "pointer";
btn.style.display = "none";
btn.style.zIndex = "999";

document.body.appendChild(btn);


// show button on scroll
window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        btn.style.display = "block";
    } else {
        btn.style.display = "none";
    }


function orderWhatsApp(product) {
    let phone = "355691234567";
    let message = `Përshëndetje! Dua të porosis: ${product}`;
    let url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
}


});