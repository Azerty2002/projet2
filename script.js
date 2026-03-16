// challenge 1
function ageInDays() {
    var birthYear = prompt('what Year were you born... Good friend');
    var ageInDays = (2026 - birthYear)*365;
    var h1 = document.createElement('h1');
    var textAnswer = document.createTextNode('you are ' + ageInDays + 'days');
    h1.setAttribute('id', 'ageInDays');
    h1.append(textAnswer);
    document.getElementById('flex-box-result').appendChild(h1);
}

function reset(){
    document.getElementById('ageInDays').remove();
}

// challenge 2
function generate(){
    var image = document.createElement('img');
    var div = document.getElementById('flex-cat-gen');
    image.src="https://images.pexels.com/photos/12461375/pexels-photo-12461375.jpeg";
    div.appendChild(image);
    image.id = "image";
}
function exit(){
    var img = document.getElementById("image");
    if(img){
        img.remove();
    }
}

//challenge 3

// Ajouter les événements au clic
document.getElementById("rock").onclick = () => playGame("rock");
document.getElementById("paper").onclick = () => playGame("paper");
document.getElementById("scissors").onclick = () => playGame("scissors");

function playGame(playerChoice) {

    const choices = ["rock", "paper", "scissors"];

    // Choix aléatoire de l'ordinateur
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let result = "";

    // Logique du jeu
    if (playerChoice === computerChoice) {
        result = "Égalité ";
    } 
    else if (
        (playerChoice === "rock" && computerChoice === "scissors") ||
        (playerChoice === "paper" && computerChoice === "rock") ||
        (playerChoice === "scissors" && computerChoice === "paper")
    ) {
        result = "Tu as gagné ";
    } 
    else {
        result = "Tu as perdu ";
    }

    displayResult(playerChoice, computerChoice, result);
}

function displayResult(player, computer, result) {

    const images = {
        rock: "./image/rock.png",
        paper: "./image/paper.png",
        scissors: "./image/scissor.png"
    };

    const container = document.getElementById("flex-box-rps-div");

    container.innerHTML = "";

    const playerDiv = document.createElement("div");
    const resultDiv = document.createElement("div");
    const computerDiv = document.createElement("div");
    const buttonDiv = document.createElement("div");

    playerDiv.innerHTML = `<img src="${images[player]}" height="150" width="150">`;
    computerDiv.innerHTML = `<img src="${images[computer]}" height="150" width="150">`;

    resultDiv.innerHTML = `<h2>${result}</h2>`;

    buttonDiv.innerHTML = `<button class="btn btn-warning" onclick="replayGame()">Rejouer</button>`;

    container.appendChild(playerDiv);
    container.appendChild(resultDiv);
    container.appendChild(computerDiv);
    container.appendChild(buttonDiv);
}

function replayGame() {

    const container = document.getElementById("flex-box-rps-div");

    container.innerHTML = `
        <img id="rock" src="./image/rock.png" height="150" width="150">
        <img id="paper" src="./image/paper.png" height="150" width="150">
        <img id="scissors" src="./image/scissor.png" height="150" width="150">
    `;

    document.getElementById("rock").onclick = () => playGame("rock");
    document.getElementById("paper").onclick = () => playGame("paper");
    document.getElementById("scissors").onclick = () => playGame("scissors");
}