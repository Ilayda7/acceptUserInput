// 1. EASY WAY = window prompt

//let username;

//username = window.prompt("Whats your username?");

//console.log(username);


// 2. PROF WAY = HTML textbox

let username;

document.getElementById("mySubmit").onclick = function(){
    username = document.getElementById("myText").value;
    document.getElementById("myH1").textContent = `Hello ${username}`;
}
