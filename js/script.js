// Navbar active link highlight
const links = document.querySelectorAll("nav ul li a");

links.forEach(link=>{
    link.addEventListener("click",()=>{
        links.forEach(l=>l.classList.remove("active"));
        link.classList.add("active");
    });
});

// Simple scroll animation
const cards = document.querySelectorAll(".card");

window.addEventListener("scroll",()=>{
    cards.forEach(card=>{
        const pos = card.getBoundingClientRect().top;
        if(pos < window.innerHeight - 100){
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";
        }
    });
});
