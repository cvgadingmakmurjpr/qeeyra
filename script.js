console.log("JS CONNECTED ✅");

// fade tambahan
document.addEventListener("DOMContentLoaded", () => {
    const card = document.querySelector(".card");
    card.style.opacity = "0";

    setTimeout(() => {
        card.style.transition = "1.5s";
        card.style.opacity = "1";
    }, 200);
});

// klik muncul love ❤️
document.addEventListener("click", function(e) {
    let heart = document.createElement("div");
    heart.innerHTML = "❤️";

    heart.style.position = "absolute";
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    heart.style.fontSize = "20px";
    heart.style.pointerEvents = "none";
    heart.style.animation = "fadeOut 1s forwards";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 1000);
});
