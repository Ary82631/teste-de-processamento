// ------- Funções auxiliares -------

function log(msg) {
    const ul = document.getElementById("history");
    const li = document.createElement("li");
    li.textContent = msg;
    ul.prepend(li);
}

function mostrarResultado(titulo, arr) { 
    const div = document.getElementById("results");
    div.innerHTML = "<h3>" + titulo + "</h3>";
    div.innerHTML += arr.join(", "); // Exibe os elementos
}

// ------- Gerar listas -------

function naturais(n) {
    return Array.from({length: n}, (_, i) => i + 1);
}

function pares(n) {
    return Array.from({length: n}, (_, i) => 2 * (i + 1));
}

function impares(n) {
    return Array.from({length: n}, (_, i) => 2 * i + 1);
}

function multiplos3(n) {
    return Array.from({length: n}, (_, i) => 3 * (i + 1));
}

function divisores12() {
    const arr = [];
    for (let i = 1; i <= 12; i++) {
        if (12 % i === 0) arr.push(i);
    }
    return arr;
}

function fatorial(n) {
    let r = 1n;
    for (let i = 1n; i <= BigInt(n); i++) r *= i;
    return r;
}

function calcularFatorial(n) {
    let inicio = performance.now(); // começa a medir o tempo

    // Usa BigInt para evitar overflow em factoriais grandes
    let f = 1n;
    for (let i = 1n; i <= BigInt(n); i++) {
        f *= i;
    }

    let fim = performance.now(); // termina a medição

    let tempo = (fim - inicio).toFixed(4); // milissegundos

    // Escreve no elemento `results` (id presente no HTML)
    document.getElementById("results").innerHTML =
        "<h3>Fatorial de " + n + "</h3>" +
        "Tempo: " + tempo + " ms<br>" +
        "Valor: " + f.toString(); //to sting para evitar notação científica
}

// ------- Handlers dos botões -------

const sizeSelect = document.getElementById("sizeSelect");

document.getElementById("btnNaturais").onclick = () => {
    const N = Number(sizeSelect.value);
    const r = naturais(N);
    mostrarResultado("Primeiros " + N + " naturais", r);
    log("Gerados " + N + " naturais");
};

document.getElementById("btnPares").onclick = () => {
    const N = Number(sizeSelect.value);
    const r = pares(N);
    mostrarResultado("Primeiros " + N + " pares", r);
    log("Gerados " + N + " pares");
};

document.getElementById("btnImpares").onclick = () => {
    const N = Number(sizeSelect.value);
    const r = impares(N);
    mostrarResultado("Primeiros " + N + " ímpares", r);
    log("Gerados " + N + " ímpares");
};

document.getElementById("btnMult3").onclick = () => {
    const N = Number(sizeSelect.value);
    const r = multiplos3(N);
    mostrarResultado("Primeiros " + N + " múltiplos de 3", r);
    log("Gerados " + N + " múltiplos de 3");
};

document.getElementById("btnDiv12").onclick = () => {
    const r = divisores12();
    mostrarResultado("Divisores de 12", r);
    log("Calculados divisores de 12");
};

document.getElementById("btnFatorial").onclick = () => {
    const n = Number(document.getElementById("factInput").value);
    calcularFatorial(n);
    log("Calculado fatorial de " + n);
};

// ------- Teste de desempenho -------

document.getElementById("btnTestes").onclick = () => {
    const N = Number(sizeSelect.value);

    const tarefas = [
        ["Naturais", () => naturais(N)],
        ["Pares", () => pares(N)],
        ["Ímpares", () => impares(N)],
        ["Múltiplos de 3", () => multiplos3(N)]
    ];

    let texto = "<h3>Tempos para n = " + N + "</h3>";

    for (const [nome, fn] of tarefas) {
        const t0 = performance.now();
        fn();
        const t1 = performance.now();
        texto += nome + ": " + Math.round(t1 - t0) + " ms <br>";
        log(nome + " (" + N + ") = " + Math.round(t1 - t0) + " ms ");
    }

    document.getElementById("results").innerHTML = texto;
};
