
// Recebendo elementos html.
const form = document.querySelector("form");
const min = document.getElementById("min-number");
const max = document.getElementById("max-number");
const quantity = document.getElementById("number-quantity");
const noRepeat = document.getElementById("no-repeat-btn");
const btnDraw = document.getElementById("draw");
const areaTemplate = document.getElementById("initial-form")
const newAreaTemplate = document.getElementById("results-form")
const showResultsArea = document.getElementById("show-results")

function drawNumbers(minVal, maxVal, countVal, allowRepeat) {
  // Define limites para o sorteio.
  let min = Math.ceil(minVal);
  let max = Math.floor(maxVal);

  // Garante que o minimo não seja maior que o maximo.
  if (min > max) { [min, max] = [max, min]; }

  // Intervalo do sorteio.
  const rangeSize = max - min + 1;

  if (!allowRepeat && countVal > rangeSize) {
    // Retorna o erro se a quantidade de números for maior que o intervalo escolhido.
    return { error: `Erro: A quantidade de números (${countVal}) é maior que o intervalo disponível (${rangeSize})` };
  }

  if (allowRepeat) {
    // Sorteio com repetição
    const results = [];
    for (let i = 0; i < countVal; i++) {
      // Gera um número inteiro aleatório entre min e max
      const newNumber = Math.floor(Math.random() * rangeSize) + min;
      results.push(newNumber)
    }
    return results;
  } else {

    // --- Sorteio Sem Repetição (Fisher-Yates) ---
    const allNumbers = Array.from({ length: rangeSize }, (_, i) => i + min);

    // 2. Embaralha
    for (let i = allNumbers.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allNumbers[i], allNumbers[j]] = [allNumbers[j], allNumbers[i]];
    }

    // 3. Retorna os primeiros 'countVal' números
    return allNumbers.slice(0, countVal);
  }

}


function showResults(drawedNumbers) {
  // Oculta a área de inputs e exibe a dos resultados.
  areaTemplate.classList.add("disappear");
  newAreaTemplate.classList.remove("disappear");

  // 2. Monta o HTML dos números sorteados
  // Limpa a área de resultados antes de adicionar novos números
  showResultsArea.innerHTML = '';

  // 2. Animação e Montagem do HTML dos números sorteados
  drawedNumbers.forEach((num, index) => {

    // Cria o elemento de div
    const newDiv = document.createElement('div');

    // Cria o elemento Span
    const newSpan = document.createElement('span');
    newSpan.textContent = num;


    // Define classes iniciais
    newSpan.classList.add('random-numbers',  'hidden-number');
    newDiv.classList.add('dice');

    // Define o atraso individual no estilo, que controla o efeito cascata 
    newDiv.style.animationDelay = `${index * 0.1}s`;
    // newSpan.style.animationDelay = `${index * 0.1}s`;

    // Anexa ao DOM
    showResultsArea.appendChild(newDiv);
    newDiv.appendChild(newSpan);

    // Inicia a Animação
    void newDiv.offsetHeight;
    void newSpan.offsetHeight;

    // Aplica a classe que inicia a animação
    newDiv.classList.add('dice-rotate');
    newSpan.classList.add('appear');


  });




  //Lógica do botão "Sortear Novamente"
  const btnDrawAgain = document.getElementById("draw-again");

  if (btnDrawAgain) {
    btnDrawAgain.addEventListener('click', () => {
      newAreaTemplate.classList.add("disappear");
      areaTemplate.classList.remove("disappear");
      // Limpar showResultsArea.innerHTML aqui não é estritamente necessário
      // se showResults for chamado no próximo sorteio, mas pode ser feito.
    });
  }

}


form.addEventListener('submit', function (event) {
  // Previne o reset da página.
  event.preventDefault();

  // Captura e converte o valor das constantes.
  const minVal = parseInt(min.value);
  const maxVal = parseInt(max.value);
  const countVal = parseInt(quantity.value);

  // Captura o estado da checkbox.
  const allowRepeat = !noRepeat.checked;

  // Verificação de segurança para ver se são números.
  if (isNaN(minVal) || isNaN(maxVal) || isNaN(countVal) || countVal <= 0) {
    alert("Por favor, preencha todos os campos corretamente.");
    return;
  }

  // Executa o sorteio (se tudo tiver certo graças a Deus).
  const results = drawNumbers(minVal, maxVal, countVal, allowRepeat);

  // Avisa se foi um erro ou se tudo tiver certo mostra o resultado.
  if (results.error) {
    alert(results.error); // Mensagem de erro se a quantidade for muito grande
  } else {
    showResults(results);
  }
});