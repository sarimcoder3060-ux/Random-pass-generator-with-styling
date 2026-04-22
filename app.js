let paragraph = document.getElementById("para")

function randomPassword() {
    var characters = "QWERTYUIOPASDFGHJKLZXCVBNM1234567890&#"
    var randomPass = "";

    for(let i = 0; i < 8; i++ ) {
        var  randomCharacter = characters[Math.floor(Math.random()*characters.length)]
        randomPass = randomPass + randomCharacter
    }
    paragraph.innerHTML = randomPass
}
