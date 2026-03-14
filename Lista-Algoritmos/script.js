// =============================
// L01A - Celsius para Fahrenheit
// F = (9 * C + 160) / 5
// =============================

function L01A(){

let C = Number(prompt("Digite a temperatura em Celsius"))

let F = (9 * C + 160) / 5

alert("Temperatura em Fahrenheit: " + F)

}

// =============================
// L01B - Fahrenheit para Celsius
// =============================

function L01B(){

let F = Number(prompt("Digite Fahrenheit"))

let C = (F - 32) * (5/9)

alert("Celsius: " + C)

}

// =============================
// L01C - Volume de uma lata
// =============================

function L01C(){

let raio = Number(prompt("Digite o raio"))
let altura = Number(prompt("Digite a altura"))

let volume = 3.1416 * (raio ** 2) * altura

alert("Volume: " + volume)

}

// =============================
// L01D - Combustível de viagem
// =============================

function L01D(){

let tempo = Number(prompt("Tempo da viagem"))
let velocidade = Number(prompt("Velocidade média"))

let distancia = tempo * velocidade
let litros = distancia / 12

alert(
"Velocidade: " + velocidade +
"\nTempo: " + tempo +
"\nDistância: " + distancia +
"\nLitros usados: " + litros
)

}

// =============================
// L01E - Prestação em atraso
// =============================

function L01E(){

let valor = Number(prompt("Valor da prestação"))
let taxa = Number(prompt("Taxa (%)"))
let tempo = Number(prompt("Tempo"))

let prestacao = valor + (valor * taxa/100) * tempo

alert("Prestação: " + prestacao)

}

// =============================
// L01F - Troca de valores
// =============================

function L01F(){

let A = prompt("Valor de A")
let B = prompt("Valor de B")

let temp = A
A = B
B = temp

alert("Novo A: " + A + "\nNovo B: " + B)

}

// =============================
// L01G - Operações entre A B C D
// =============================

function L01G(){

let A = Number(prompt("A"))
let B = Number(prompt("B"))
let C = Number(prompt("C"))
let D = Number(prompt("D"))

alert(
"A+B=" + (A+B) +
"\nA*B=" + (A*B) +
"\nA+C=" + (A+C) +
"\nA*C=" + (A*C) +
"\nA+D=" + (A+D) +
"\nA*D=" + (A*D) +
"\nB+C=" + (B+C) +
"\nB*C=" + (B*C) +
"\nB+D=" + (B+D) +
"\nB*D=" + (B*D) +
"\nC+D=" + (C+D) +
"\nC*D=" + (C*D)
)

}

// =============================
// L01H - Volume caixa retangular
// =============================

function L01H(){

let comprimento = Number(prompt("Comprimento"))
let largura = Number(prompt("Largura"))
let altura = Number(prompt("Altura"))

let volume = comprimento * largura * altura

alert("Volume: " + volume)

}

// =============================
// L01I - Quadrado da diferença
// =============================

function L01I(){

let A = Number(prompt("A"))
let B = Number(prompt("B"))

let resultado = (A - B) ** 2

alert("Resultado: " + resultado)

}

// =============================
// L01J - Dólar para Real
// =============================

function L01J(){

let cotacao = Number(prompt("Cotação do dólar"))
let dolares = Number(prompt("Quantidade em dólar"))

let reais = dolares * cotacao

alert("Valor em reais: " + reais)

}

// =============================
// L01K - Real para Dólar
// =============================

function L01K(){

let cotacao = Number(prompt("Cotação do dólar"))
let reais = Number(prompt("Quantidade em reais"))

let dolares = reais / cotacao

alert("Valor em dólares: " + dolares)

}

// =============================
// L01L - Soma dos quadrados
// =============================

function L01L(){

let A = Number(prompt("A"))
let B = Number(prompt("B"))
let C = Number(prompt("C"))

let resultado = A**2 + B**2 + C**2

alert("Resultado: " + resultado)

}

// =============================
// L01M - Quadrado da soma
// =============================

function L01M(){

let A = Number(prompt("A"))
let B = Number(prompt("B"))
let C = Number(prompt("C"))

let resultado = (A + B + C) ** 2

alert("Resultado: " + resultado)

}

