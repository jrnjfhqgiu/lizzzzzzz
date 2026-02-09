
let game = document.getElementById("game");

function startGame() {
  game.innerHTML = "<h2>Misión 1: Puzzle</h2><p>Así como este puzzle, todo tiene sentido cuando estamos juntas. Tú y yo siempre encajamos.</p><button onclick='mission2()'>Continuar</button>";
}

function mission2() {
  game.innerHTML = "<h2>Misión 2</h2><p>Ordena la frase:</p><p>entre / personas / todas / siempre / te / elegiría / a / ti</p><button onclick='mission3()'>Continuar</button>";
}

function mission3() {
  game.innerHTML = "<h2>Misión 3</h2><p>Sopa de letras (imaginaria)</p><p>entre todas las personas siempre te elegiría a ti</p><button onclick='mission4()'>Continuar</button>";
}

function mission4() {
  game.innerHTML = "<h2>Misión 4</h2><p>Dispara a los corazones 💘</p><button onclick='mission5()'>Continuar</button>";
}

function mission5() {
  let count = 5;
  game.innerHTML = "<h2>Misión 5</h2><p id='count'>5</p>";
  let interval = setInterval(() => {
    count--;
    document.getElementById("count").innerText = count;
    if(count === 0){
      clearInterval(interval);
      mission6();
    }
  },1000);
}

function mission6() {
  game.innerHTML = "<h2>¿Quieres ser mi San Valentín? 💖</h2><button id='yes' onclick='final()'>Sí</button><button id='no' onclick='growYes()'>No</button>";
}

function growYes(){
  document.getElementById("yes").style.fontSize = "40px";
  document.getElementById("no").style.display = "none";
}

function final(){
  game.innerHTML = "<h2>Te amo sin importar qué y siempre lo haré 💕</h2><p>Con amor, Day ❤️</p>";
}
