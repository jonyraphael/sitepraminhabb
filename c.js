// ======================
// SOM
// ======================

const clickSound = new Audio("click.mp3");

// ======================
// SENHA
// ======================

let senha = "";
const correta = "181025";

function atualizarBolinhas(){
    for(let i = 1; i <= 6; i++){
        const dot = document.getElementById("d" + i);

        if(dot){
            dot.classList.toggle("active", i <= senha.length);
        }
    }
}

function digitar(n){
    clickSound.play();

    if(senha.length < 6){
        senha += n;
        atualizarBolinhas();
    }
}

function limpar(){
    clickSound.play();
    senha = senha.slice(0,-1);
    atualizarBolinhas();
}

function verificar(){

    clickSound.play();

    if(senha === correta){

        const tela = document.getElementById("transicao");

        tela.classList.add("ativa");

        setTimeout(() => {
            window.location.href = "a.html";
        }, 4500);

    }else{

        senha = "";
        atualizarBolinhas();
        alert("Senha errada 💔");

    }
}

// ======================
// PLAYER
// ======================

const audio = document.getElementById("audio");
const titulo = document.getElementById("nomeMusica");
const capa = document.getElementById("capaMusica");
const progresso = document.getElementById("progresso");
const btnPlay = document.getElementById("btnPlay");

let index = 0;

const musicas = [
    {
        nome:"Nossa música 💜",
        src:"musica1.mpeg",
        capa:"gi1.jpeg"
    },
    {
        nome:"Lembrança nossa 💚",
        src:"musica2.mpeg",
        capa:"gi2.jpeg"
    },
    {
        nome:"Te amo muito 💜",
        src:"musica3.mpeg",
        capa:"gi3.jpeg"
    }
];

function carregarMusica(){

    if(!audio || !titulo || !capa) return;

    audio.src = musicas[index].src;
    titulo.innerText = musicas[index].nome;
    capa.src = musicas[index].capa;

    capa.style.transform = "scale(.9)";

    setTimeout(() => {
        capa.style.transform = "scale(1)";
    },200);
}

function playPause(){

    if(!audio) return;

    if(audio.paused){

        audio.play();

        if(btnPlay){
            btnPlay.innerText = "⏸";
        }

        if(capa){
            capa.classList.add("tocando");
        }

    }else{

        audio.pause();

        if(btnPlay){
            btnPlay.innerText = "▶";
        }

        if(capa){
            capa.classList.remove("tocando");
        }
    }
}

function proxima(){

    index = (index + 1) % musicas.length;

    carregarMusica();

    if(audio){
        audio.play();
    }

    if(btnPlay){
        btnPlay.innerText = "⏸";
    }

    if(capa){
        capa.classList.add("tocando");
    }
}

function anterior(){

    index = (index - 1 + musicas.length) % musicas.length;

    carregarMusica();

    if(audio){
        audio.play();
    }

    if(btnPlay){
        btnPlay.innerText = "⏸";
    }

    if(capa){
        capa.classList.add("tocando");
    }
}

if(audio){

    audio.addEventListener("ended", proxima);

    audio.addEventListener("timeupdate", () => {

        if(progresso){

            progresso.value =
            (audio.currentTime / audio.duration) * 100 || 0;

        }
    });
}

function mudarTempo(){

    if(audio && progresso){

        audio.currentTime =
        (progresso.value / 100) * audio.duration;

    }
}

// ======================
// TIMER
// ======================

function atualizarTimer(){

    const dias = document.getElementById("dias");

    if(!dias) return;

    const inicio = new Date("2025-10-18");
    const agora = new Date();

    const diff = agora - inicio;

    document.getElementById("dias").innerText =
        Math.floor(diff / 86400000);

    document.getElementById("horas").innerText =
        Math.floor(diff / 3600000) % 24;

    document.getElementById("minutos").innerText =
        Math.floor(diff / 60000) % 60;

    const segundos = document.getElementById("segundos");

    if(segundos){
        segundos.innerText =
            Math.floor(diff / 1000) % 60;
    }
}

setInterval(atualizarTimer,1000);
atualizarTimer();

// ======================
// SURPRESA FINAL
// ======================

function mostrarFinal(){

    const final = document.getElementById("final");

    if(final){
        final.classList.remove("hidden");
    }
}

function fecharFinal(){

    const final = document.getElementById("final");

    if(final){
        final.classList.add("hidden");
    }
}

// ======================
// CORAÇÕES
// ======================

const container = document.querySelector(".coracoes");

if(container){

    setInterval(() => {

        const emojis = ["💜","💕","💖","✨"];

        let item = document.createElement("span");

        item.innerHTML =
        emojis[Math.floor(Math.random()*emojis.length)];

        item.style.left =
        Math.random() * 100 + "vw";

        item.style.fontSize =
        (Math.random() * 20 + 15) + "px";

        container.appendChild(item);

        setTimeout(() => {
            item.remove();
        },6000);

    },600);
}

// ======================
// INICIAR
// ======================

carregarMusica();

function mostrarFinal(){
    document.getElementById("final").classList.remove("hidden");
}

function fecharFinal(){
    document.getElementById("final").classList.add("hidden");
}