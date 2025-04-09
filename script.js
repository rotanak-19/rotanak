const messages = [
    "Eh? What?🤨",
    "You still clicked No? It must be a mistake. Try again🙄",
    "C’mon, don’t play hard to get and keep me waiting😍",
    "Just click yes, please. You don’t want to see me sad, do you?😭",
    "Last chance before I cry. Just click yes, please😭",
    "Fine, I’ll wait… but love doesn’t wait forever🤣",
    "Alright, let’s make a deal click Yes, and I’ll give you a kiss😘",
    "Why are you still here? That means you’re interested. Just admit it😏",
    "Okay 🙂, I give up now... (Just kidding, I’ll never stop until you accept to be mai crush🤣)",
    "You really made me mad now😡",
    "AAHHH Please say yes!!! 😭",
    "I'm running out of patience now...😭"

];

let messageIndex = 0;

function handleNoClick() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    noButton.textContent = messages[messageIndex];
    messageIndex = (messageIndex + 1) % messages.length;
    const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
    yesButton.style.fontSize = `${currentSize * 1.5}px`;
}

function handleYesClick() {
    for (let i = 0; i < 30; i++) {
        setTimeout(createHeart, i * 100);
    }
    setTimeout(() => {
        window.location.href = "yes_page.html";
    }, 3500);
}


function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('heart');
    heart.style.left = Math.random() * 100 + 'vw'; // random horizontal position
    heart.style.top = '100vh'; // start from bottom
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 3000);
}