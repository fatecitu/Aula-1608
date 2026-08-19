function calculaImc(peso, altura) {
   const imc = peso / (altura ** 2)
   return imc
}
//console.log(`O meu IMC é: ${calculaImc(80,1.71)}`)
function processaCalculo(event) {
   if (event) event.preventDefault() //evita recarregar
   //pegando os campos da tela
   const nome = document.getElementById('nome').value
   const peso = document.getElementById('peso').value
   const altura = document.getElementById('altura').value
   const nascimento = document.getElementById('nascimento').value
   //Validação básica
   if (!nome || !nascimento) {
      alert('Por favor, preencha o nome e nascimento!')
      return
   }
   if (isNaN(peso) || isNaN(altura)) {
      alert('O peso e a altura devem ser números válidos!')
      return
   }
   //define a área do resultado
   const divResultado =
      document.getElementById('resultado')
   //efetuando o cálculo
   const imc = calculaImc(peso, altura)
   const classificacao = classificaImc(imc)
   //mostrando o resultado
   divResultado.style.display = 'block' //volta a mostrar
   divResultado.innerHTML = `<b>${nome}</b>, o seu IMC é <b>${imc.toFixed(2)}</b>, <br>portanto você está <b class='marcatexto'>${classificacao}</b>`
}
/**
 * Obtém a classificação do IMC
 * @author Ricardo Leme
 * @since 2026-08-18
 * @version 1.0.0
 * @description Esta função mostra a classificação do IMC
 * @param {number} imc - o valor já calculado do IMC
 * @returns {string} A classificação do IMC
 */
function classificaImc(imc) {
   let resultado = '' //começa vazio
   if (imc < 18.5) { resultado = 'Abaixo do peso' }
   else if (imc < 25) { resultado = 'Peso Normal' }
   else if (imc < 30) { resultado = 'Sobrepeso' }
   else { resultado = 'Obesidade' }
   return resultado
}
//limpar o resultado
document.addEventListener('reset', ()=> {
   const divResultado = document.getElementById('resultado')
   //limpamos o texto
   divResultado.innerHTML = ''
   //ocultamos o elemento
   divResultado.style.display = 'none'
})