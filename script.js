const words = ["Frontend-Developer", "Backend-Developer", "Database-Manager", "FullStack-Developer"]

const typingTexts = new Typed(".changingText", {
    strings: words,
    typeSpeed: 100,
    backSpeed: 50,
    backDelay: 1500,
    startDelay: 500,
    loop: true,
    showCursor: true,
    cursorChar: '|'
})