const screens = document.querySelectorAll(".screen");


function showScreen(screenId) {

    screens.forEach(screen => {
        screen.classList.remove("active");
    });

    document
        .getElementById(screenId)
        .classList.add("active");

}


/* NAVIGATION */

document.getElementById("enterButton")
.addEventListener("click", () => {

    showScreen("birthday");

});


document.getElementById("birthdayButton")
.addEventListener("click", () => {

    showScreen("instagram");

});


document.getElementById("instagramButton")
.addEventListener("click", () => {

    showScreen("snapchat");

});


document.getElementById("snapchatButton")
.addEventListener("click", () => {

    showScreen("aachaji");

});


document.getElementById("aachajiButton")
.addEventListener("click", () => {

    showScreen("distance");

});


document.getElementById("distanceButton")
.addEventListener("click", () => {

    showScreen("secret");

});


/* SECRET CODE */

const secretInput =
    document.getElementById("secretInput");

const unlockButton =
    document.getElementById("unlockButton");

const pinMessage =
    document.getElementById("pinMessage");

const photoReveal =
    document.getElementById("photoReveal");


unlockButton.addEventListener("click", () => {

    const enteredCode =
        secretInput.value.trim().toUpperCase();


    if (enteredCode === "NEZUKO") {

        pinMessage.textContent =
            "ACCESS GRANTED 🔓🗿";

        photoReveal.classList.add("show");

        secretInput.style.display = "none";

        unlockButton.style.display = "none";

    } else {

        pinMessage.textContent =
            "Nice try, Madamji. 👀😂";

        secretInput.value = "";

    }

});


document.getElementById("photoButton")
.addEventListener("click", () => {

    showScreen("mystery");

});


document.getElementById("mysteryButton")
.addEventListener("click", () => {

    showScreen("shayari");

});


document.getElementById("shayariButton")
.addEventListener("click", () => {

    showScreen("cake");

});


/* CAKE */

const blowButton =
    document.getElementById("blowButton");

const flames =
    document.getElementById("flames");

const finalButton =
    document.getElementById("finalButton");


blowButton.addEventListener("click", () => {

    flames.classList.add("out");

    blowButton.style.display = "none";


    setTimeout(() => {

        finalButton.classList.remove("hidden");

    }, 1000);

});


/* FINAL */

finalButton.addEventListener("click", () => {

    showScreen("final");

    createConfetti();

});


/* CONFETTI */

function createConfetti() {

    const confetti =
        document.getElementById("confetti");

    const emojis = [
        "🎉",
        "✨",
        "🎈",
        "🥳",
        "🎊",
        "🖤"
    ];


    for (let i = 0; i < 45; i++) {

        const piece =
            document.createElement("span");

        piece.classList.add("confetti-piece");

        piece.textContent =
            emojis[
                Math.floor(
                    Math.random() *
                    emojis.length
                )
            ];

        piece.style.left =
            Math.random() * 100 + "vw";

        piece.style.animationDuration =
            3 + Math.random() * 4 + "s";

        piece.style.animationDelay =
            Math.random() * 1 + "s";

        confetti.appendChild(piece);

    }

}