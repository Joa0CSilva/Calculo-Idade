'use strict'

const botaoCalcular = document.getElementById('calcular')

function calcularIdade () {
    const anoNasc = document.getElementById('ano-nascimento')
    const resultado = document.getElementById('resultado')
    const anoAtual = 2026

    const idade = anoAtual - anoNasc.value
    
    resultado.textContent = idade
}

botaoCalcular.onclick = calcularIdade