
// ============================================
// FIREBASE - ESTACIONAMENTO HT ELETRONICA
// ============================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/11.0.2/firebase-app.js";

import {
    getDatabase,
    ref,
    onValue
} from "https://www.gstatic.com/firebasejs/11.0.2/firebase-database.js";

// ============================================
// CONFIGURACAO DO FIREBASE
// ============================================

const firebaseConfig = {
    apiKey: "AIzaSyCIN9j8GzvcOzfvJGKJYgUEDjYNCl7Lpog",
    authDomain: "estacionamento-fdc5f.firebaseapp.com",
    databaseURL: "https://estacionamento-fdc5f-default-rtdb.firebaseio.com",
    projectId: "estacionamento-fdc5f",
    storageBucket: "estacionamento-fdc5f.firebasestorage.app",
    messagingSenderId: "134458266669",
    appId: "1:134458266669:web:da81bb5f8da604e6d394a4"
};

// ============================================
// INICIALIZACAO
// ============================================

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);

// ============================================
// REFERENCIAS DO BANCO
// ============================================

const vagasRef = ref(database, "estacionamento/vagas");
const ledRef = ref(database, "estacionamento/led");

// ============================================
// ELEMENTOS DO SITE
// ============================================

const statusPanel = document.getElementById("status-panel");
const ledIndicator = document.getElementById("led-indicator");

const totalVagas = 4;
const estadosVagas = [false, false, false, false];

// ============================================
// ATUALIZAR UMA VAGA
// ============================================

function atualizarVaga(numero, ocupada) {

    const vaga = document.getElementById(`vaga${numero}`);

    if (!vaga) return;

    const status = vaga.querySelector(".vaga-status");

    vaga.classList.toggle("ocupada", ocupada);
    vaga.classList.toggle("livre", !ocupada);

    status.textContent = ocupada ? "OCUPADA" : "LIVRE";
}

// ============================================
// ATUALIZAR CONTADORES
// ============================================

function atualizarContadores() {

    const ocupadas = estadosVagas.filter(Boolean).length;
    const livres = totalVagas - ocupadas;

    document.getElementById("total-vagas").textContent = totalVagas;

    document.getElementById("vagas-ocupadas").textContent = ocupadas;

    document.getElementById("vagas-livres").textContent = livres;
}

// ============================================
// MONITORAR AS QUATRO VAGAS
// ============================================

onValue(vagasRef, (snapshot) => {

    const dados = snapshot.val() || {};

    for (let i = 1; i <= totalVagas; i++) {

        const ocupada = dados[`vaga${i}`] === true;

        estadosVagas[i - 1] = ocupada;

        atualizarVaga(i, ocupada);
    }

    atualizarContadores();

}, (erro) => {

    console.error("Erro ao ler vagas:", erro);

});

// ============================================
// MONITORAR LED
// ============================================

onValue(ledRef, (snapshot) => {

    const ligado = snapshot.val() === true;

    statusPanel.textContent = ligado
        ? "LED LIGADO"
        : "LED DESLIGADO";

    statusPanel.style.color = ligado
        ? "#39ff14"
        : "#ff304f";

    ledIndicator.classList.toggle("ligado", ligado);

    ledIndicator.classList.toggle("desligado", !ligado);

}, (erro) => {

    console.error("Erro ao ler LED:", erro);

});

// ============================================
// FINALIZACAO
// ============================================

console.log("Monitoramento Firebase iniciado!");
