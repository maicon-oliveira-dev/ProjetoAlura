// ========================= VERSÃO ORIGINAL PRESERVADA =========================
// Este bloco abaixo representa a sua implementação inicial.
// Ele foi mantido como referência para comparar com uma versão mais organizada.

/*
// boloco de aulas alura  

// variaveis 
// 1  let numeroSecreto = gerarNumeroAleatorio(); numeroSecreto  serve para chamar a função gerarNumeroAleatorio()
// e fazer uso dela no sistema 

// aqui iremos crair uma lista usando um array [] para não repetir os numeros que ja sorteamos 
let listaDeNumerosSorteados =[];
let numeroLimite = 10;

let numeroSecreto = gerarNumeroAleatorio();

// 02 tentavivas = 1; inicar a contagem de trentaivas que o usuario presisou para achar o numero secreto 
// gerado pela função gerarNumeroAleatorio
let tentativas = 1;


// 03 função para exibir texto recene os parametros celecao e texto 
// aonde celeção recebe a informação do hmtl no caso aqui é o h1 e o p buscado no HTML da pagina
// usando as proprierdades document.querySelector celceionamos o h1 e o p para o parametro colecao em let campo = document.querySelector(celecao);
// usando campo + innerHTML  e usando o parametro texto pasamos a informação  e trocamos o texto qunado chamaos a função 
function exibirTextoNaTela(celecao, texto) {
    let campo = document.querySelector(celecao);
    campo.innerHTML = texto;

    if (typeof responsiveVoice !== 'undefined') {
        responsiveVoice.speak(texto, 'Brazilian Portuguese Female', { rate: 1.2 });
    }
}


// 4 função aqui aonde damos vida para a função exibirTextoNaTela passando as informação para os parametro celecao e texto
// exibirTextoNaTela('h1', 'Jogo Do Numero Secreto' );
// exibirTextoNaTela('p', 'Escolha um numero entre 1 e 10');
// e tambem damos uso para outras funcionalidades do sistema usar a função de maneira que não repita codgo massivo   
function ExibirTextoInicial() {
    exibirTextoNaTela('h1', 'Jogo Do Numero Secreto' );
    exibirTextoNaTela('p', 'Escolha um numero entre 1 e 10'); 
}
// chamamos a função ExibirTextoInicial para quando ler o arquivo js ja mude os textos da tela
ExibirTextoInicial()


//  5 funnção pricipal do sistema aqui o sistema fuinciona 
// iniciamos com verChute
// let chute = document.querySelector('.container__input').value; aqui pegamos o valor de input e guardamos em uma variavel chute 


function verchute() {
    let chute = Number(document.querySelector('.container__input').value);
// aqui temos o if pricipal da função f (chute == numeroSecreto){ se chute for igual a numero secreto o if 

  if (chute == numeroSecreto){
        exibirTextoNaTela('h1', 'Acertou!' ); //chama a função exibirTextoNaTela seleciona o h1 e subistitue o texto existente por Acertou 
        let palavraTentativa = tentativas > 1 ? 'tentativas' : 'tentativa'; // aqui entra uma variavel palavraTentativa que usa o contador de tentativa para mandar a palavra tentativa ou tentativas 
        let mensagemTentativa =`Você descobril o numero secreto com ${tentativas} ${palavraTentativa}` ; //aqui a variavel é responsavel por madnar a mensagem se o usuario  descobriu o numero secreto coloca o valor de tentativas ++ e usa a varaivel palavraTentativa para ver se é tentativa ou tentativas 
        exibirTextoNaTela('p', mensagemTentativa); //aqui chamamos a função exibirTextoNaTela damnos aos parametros as informação p e mensagemTentativa no lugar dee celecao e texto  
        document.getElementById('reiniciar').removeAttribute('disabled') //aqui usamos document.getElementById apra celeceionar o button reiniciar e removeAttribute('para remover o atribuito (disabled)')
  } else { //aqui chamamos um else com 2 condições dentro dele 
    if (chute > numeroSecreto) { //primeira condição chute maior que numero secreto 
        exibirTextoNaTela ('p', 'numero secreto é menor!'); // se for true chama exibirTextoNaTela e usa os 2 parametros para mudar o texto  ('p', 'numero secreto é menor!')
    } else {//segunda condição chute menor que numero secreto 
        exibirTextoNaTela ('p', 'numero secreto é maior!');  //e for true chama exibirTextoNaTela e usa os 2 parametros para mudar o texto ('p', 'numero secreto é maior!');
    }
    tentativas ++; // contador de tentativa sai do um ++
    limparCampo(); //chama a função limpar campo limpa o campo cada vez que o usuario faz um chute
  }
  };   



function gerarNumeroAleatorio() { 
    let numeroEscolhido = parseInt(Math.random() * numeroLimite + 1); // aqui aonde a função gerarNumeroAleatorio acontece gera um numero aleatorio usando   parseInt(Math.random() * 10 + 1);
    let quantidadeDeElementosNaLista = listaDeNumerosSorteados.length; //aqui criamos uma variavel para evitar erro quandoa cabar os numeros que a lista pode sortear    
    
    if (quantidadeDeElementosNaLista == numeroLimite) { //quando atigir o limite limpe a lista 
        listaDeNumerosSorteados = []; // listaDeNumerosSorteados[] limpa
        
    }
    if (listaDeNumerosSorteados.includes(numeroEscolhido)) { // aqui tambem começamos trabalhar com as listar em JV usando if  (listaDeNumerosSorteados.includes(numeroEscolhido)) aqui a logica é se nuimero escolhido estiver incluso na lista 
        return gerarNumeroAleatorio();   //retorna e chama a função novamente  para gerar um numero aleatorio  
    } else{
        
        listaDeNumerosSorteados.push(numeroEscolhido) //aqui adiciona na lista listaDeNumerosSorteados o numero escolhido
        console.log(listaDeNumerosSorteados)
        return numeroEscolhido;   //retorna numero escolhido
    }

};


function limparCampo() { //aqui limpamos o campo de digitação input  a cada chute
chute = document.querySelector('.container__input'); // criamos uma variavel no escopo da função chamada chute que celeciona o input usando document.querySelector
chute.value ='';// e usa .value para 0 o campo com chute.value ='';
}
//ultima função feita na aula para reiniciar o jogo 
// cada final de jogada reincia o joogo usando function reiniciarJogo()  gerarNumeroAleatorio();
function reiniciarJogo() {
    numeroSecreto = gerarNumeroAleatorio();
    limparCampo();//chama a função limparCampo
    tentativas = 1;//chama a funnção tentativas novamente 
    ExibirTextoInicial(); //reinicia o conteudo da tela com ExibirTextoInicial
    document.getElementById('reiniciar').setAttribute('disabled', true); //aqui párte importante usa getElementById para buscar o id "reinicia"
//usa o setAttribute(pega o disabled e deixa com o valor true )    
}




/* 
Desafios
Crie uma lista vazia, com o nome listaGenerica.
Crie uma lista de linguagens de programação chamada linguagensDeProgramacao com os seguintes elementos: 'JavaScript','C','C++', 'Kotlin' e 'Python'.
Adicione à lista linguagensDeProgramacao os seguintes elementos: 'Java', 'Ruby' e 'GoLang'.
Crie uma lista com 3 nomes e exiba no console apenas o primeiro elemento.
Crie uma lista com 3 nomes e exiba no console apenas o segundo elemento.
Crie uma lista com 3 nomes e exiba no console apenas o último elemento.





let listaGenerica = [];
let linguagensDeProgramacao = ['JavaScript', 'C', 'C++', 'Kotlin', 'Python'];

linguagensDeProgramacao.push('Java','GoLang', 'Ruby');

console.log(linguagensDeProgramacao);

let listaNomes = [
    'Maicon',
    'Bruna',
    'Vitor',
    'Akemy'
];


console.log(`O  elemento de indice 0 da lista é ${listaNomes[0]}`);
console.log(`O  elemento de indice 1 da lista é ${listaNomes[1]}`);
console.log(`O  ultomo elemento da lista é ${listaNomes[listaNomes.length-1]}`);


*/

// ========================= VERSÃO SENIOR STAFF / ENGINEER =========================
// Esta versão foi organizada para mostrar uma estrutura mais limpa e profissional.
// A ideia é separar bem o estado do jogo, a manipulação da tela e as regras de negócio.

// Cria um objeto com as referências dos elementos da interface que serão alterados.
const elementosDoJogo = {
    // Armazena o título principal da página em uma propriedade fácil de acessar.
    titulo: document.querySelector('h1'),
    // Armazena o parágrafo de instruções e mensagens em uma propriedade fácil de acessar.
    paragrafo: document.querySelector('p'),
    // Armazena o campo de entrada do usuário em uma propriedade fácil de acessar.
    input: document.querySelector('.container__input'),
    // Armazena o botão de reinício em uma propriedade fácil de acessar.
    botaoReiniciar: document.getElementById('reiniciar')
};

// Cria um objeto com as variáveis principais que controlam o estado do jogo.
const estadoDoJogo = {
    // Guarda todos os números já sorteados para evitar repetição.
    listaDeNumerosSorteados: [],
    // Define o máximo de números possíveis para o sorteio.
    numeroLimite: 10,
    // Guarda o número secreto escolhido para a rodada atual.
    numeroSecreto: null,
    // Inicia a contagem de tentativas com 1.
    tentativas: 1
};

// Função reutilizável para trocar o conteúdo de qualquer elemento HTML da tela.
function exibirTextoNaTela(campo, texto) {
    // Atualiza o conteúdo interno do elemento com o texto recebido.
    campo.innerHTML = texto;

    // Verifica se a biblioteca de voz está disponível antes de usá-la.
    if (typeof responsiveVoice !== 'undefined') {
        // Faz a leitura do texto em voz alta para o usuário.
        responsiveVoice.speak(texto, 'Brazilian Portuguese Female', { rate: 1.2 });
    }
}

// Função responsável por limpar o campo de entrada após cada tentativa.
function limparCampo() {
    // Define o valor do input como vazio para preparar uma nova tentativa.
    elementosDoJogo.input.value = '';
}

// Função responsável por sortear um número único dentro do limite do jogo.
function gerarNumeroAleatorio() {
    // Gera um número aleatório entre 1 e o valor do limite definido.
    const numeroEscolhido = parseInt(Math.random() * estadoDoJogo.numeroLimite + 1);
    // Conta quantos números já foram sorteados até o momento.
    const quantidadeDeElementosNaLista = estadoDoJogo.listaDeNumerosSorteados.length;

    // Se a lista já tiver atingido o número máximo de opções, reinicia a lista.
    if (quantidadeDeElementosNaLista === estadoDoJogo.numeroLimite) {
        // Limpa a lista para começar um novo ciclo de sorteios.
        estadoDoJogo.listaDeNumerosSorteados = [];
    }

    // Se o número sorteado já existir na lista, sorteia outro novamente.
    if (estadoDoJogo.listaDeNumerosSorteados.includes(numeroEscolhido)) {
        // Chama a função de novo para gerar um número diferente.
        return gerarNumeroAleatorio();
    }

    // Adiciona o novo número à lista para evitar repetição.
    estadoDoJogo.listaDeNumerosSorteados.push(numeroEscolhido);
    // Retorna o número escolhido para ser usado como segredo.
    return numeroEscolhido;
}

// Função que prepara o jogo para começar ou reiniciar uma rodada.
function inicializarJogo() {
    // Sorteia um novo número secreto para a rodada atual.
    estadoDoJogo.numeroSecreto = gerarNumeroAleatorio();
    // Reinicia o contador de tentativas para 1.
    estadoDoJogo.tentativas = 1;
    // Limpa o campo de input antes de começar.
    limparCampo();
    // Mostra o título inicial do jogo na tela.
    exibirTextoNaTela(elementosDoJogo.titulo, 'Jogo do Número Secreto');
    // Mostra a instrução inicial para o jogador.
    exibirTextoNaTela(elementosDoJogo.paragrafo, 'Escolha um número entre 1 e 10');
    // Mantém o botão de reinício desativado até o usuário acertar.
    elementosDoJogo.botaoReiniciar.disabled = true;
}

// Função principal que processa cada tentativa do jogador.
function verchute() {
    // Lê o valor digitado, converte para número e guarda na variável chute.
    const chute = Number(elementosDoJogo.input.value);

    // Verifica se o chute do usuário é igual ao número secreto.
    if (chute === estadoDoJogo.numeroSecreto) {
        // Troca o título para mostrar que o jogador acertou.
        exibirTextoNaTela(elementosDoJogo.titulo, 'Acertou!');
        // Define a palavra certa para singular ou plural de tentativa.
        const palavraTentativa = estadoDoJogo.tentativas > 1 ? 'tentativas' : 'tentativa';
        // Monta a mensagem final com o número de tentativas usadas.
        const mensagemTentativa = `Você descobriu o número secreto com ${estadoDoJogo.tentativas} ${palavraTentativa}`;
        // Exibe a mensagem no parágrafo da tela.
        exibirTextoNaTela(elementosDoJogo.paragrafo, mensagemTentativa);
        // Habilita o botão de reiniciar após a vitória.
        elementosDoJogo.botaoReiniciar.disabled = false;
    } else {
        // Se o chute foi maior que o número secreto, dá uma dica menor.
        if (chute > estadoDoJogo.numeroSecreto) {
            // Mostra a dica para o jogador.
            exibirTextoNaTela(elementosDoJogo.paragrafo, 'O número secreto é menor!');
        } else {
            // Mostra a dica para o jogador quando o chute for menor.
            exibirTextoNaTela(elementosDoJogo.paragrafo, 'O número secreto é maior!');
        }

        // Soma 1 na quantidade de tentativas depois de cada erro.
        estadoDoJogo.tentativas += 1;
        // Limpa o input para a próxima tentativa.
        limparCampo();
    }
}

// Função responsável por reiniciar a partida do zero.
function reiniciarJogo() {
    // Chama a função de inicialização para começar uma nova rodada.
    inicializarJogo();
}

// Inicia o jogo automaticamente quando o arquivo é carregado pela página.
inicializarJogo();
















