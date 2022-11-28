const coresPadrao = ['#000000', '#D718B6', '#FF09BC', '#21E3C4'];
const colorPalette = document.querySelector('#color-palette');
const body = document.querySelector('body');
const grid = document.querySelector('#grid');
const boardSize = document.querySelector('#board-size');
const buttons = document.querySelector('#buttons');

let tamanho = 5; 


creatElement();

const color = document.querySelectorAll('#color-palette .color');

stylePalette(coresPadrao);
button();
buttonClear();

// criandoBotaoInput();
// const criandoNovaBoard = document.querySelector('#generate-board');
// criandoNovaBoard.addEventListener('click', () => { 
//     console.log(tamanho);
//     creatMatriz(tamanho);
// });

criandoBoard();

const quadro = document.querySelector('#pixel-board');

window.onload = (onLoad());

const pixel = document.querySelectorAll('div .pixel');

const clique = document.querySelector('#button-random-color');
clique.addEventListener('click', () => {
    let coresAleatorias = ['#000000'];
    for (let i = 1; i <= 4; i += 1){
    coresAleatorias[i] = geradorDeCores();
}
    stylePalette(coresAleatorias);
    localStorage.setItem('colorPalette', JSON.stringify(coresAleatorias));
});

const limpa = document.querySelector('#clear-board');
limpa.addEventListener('click', () => {
    let matriz = Array.from(document.querySelectorAll('.pixel'));
    matriz.forEach(element => {
        element.style.backgroundColor= 'white';
      });
    console.log(matriz);

    localStorage.setItem('pixelBoard', JSON.stringify(matriz));

});

colorPalette.addEventListener('click', clicaNaPaleta);
grid.addEventListener('click', pintando);


//FUNÇÕES
function creatElement() {
    for (let i = 0; i < coresPadrao.length; i+=1) {
        let criandoCores = document.createElement("div");
        criandoCores.innerText = ' ';
        criandoCores.id = `color-${i+1}`;
        criandoCores.className = "color";
        colorPalette.appendChild(criandoCores);  
    }
}

function creatMatriz(tamanho) {
    let matriz = [''];
    for (let lin = 0; lin <= tamanho-1; lin+=1) {
        matriz[lin] = [];
        for (let col = 0; col <= tamanho-1; col++) {
        matriz[lin][col]= document.createElement("div");
        matriz[lin][col].innerText = ' ';
        matriz[lin][col].id = `pixel-${lin+1}.${col+1}`;
        matriz[lin][col].className = "pixel";
        quadro.appendChild(matriz[lin][col]);
    
        }
    
    }
    matriz = Array.from(document.querySelectorAll('.pixel'));
    matriz.forEach(element => {
        element.style.backgroundColor= 'white';
      });

}

function criandoBoard() { 
        let board= document.createElement("div");
        board.innerText = ' ';
        board.id = 'pixel-board';
        grid.appendChild(board);  

}

function stylePalette(cores) { 

    color[0].style.border = '1px solid black';
    color[0].style.padding = '30px '
    color[0].style.display = 'inline-block'
    color[0].style.margin = '5px';
    color[0].style.backgroundColor = "#000000";
    
    for (let i = 1; i < color.length; i+=1) {
        color[i].style.backgroundColor = cores[i];
    }
    colorPalette.style.textAlign = 'center';
}

function buttonClear() { 
    //Criando Botão
    let botaoLimpar = document.createElement("button");
    botaoLimpar.innerText = 'Limpar';
    botaoLimpar.id = "clear-board";
    buttons.appendChild(botaoLimpar);
}

function button() { 
    //Criando Botão
    let botaoAleatoria = document.createElement("button");
    botaoAleatoria.innerText = 'Cores aleatórias';
    botaoAleatoria.id = "button-random-color";
    buttons.appendChild(botaoAleatoria);
}

function buttonClear () {
    let botaoLimpar = document.createElement("button");
    botaoLimpar.innerText = 'Limpar';
    botaoLimpar.id = "clear-board";
    buttons.appendChild(botaoLimpar);
}

function geradorDeCores() {
    let novasCores = ['#000000'];
    let hexadecimais = '0123456789ABCDEF';
    let cor = '';    
        for (let i = 0; i < 6; i+=1) {
            cor = '#';
            for (let j = 0; j < 6; j++) {
                cor += hexadecimais[Math.floor(Math.random() * 16)];
            }
            novasCores = cor;
        }
    return novasCores;
}

// function criandoBotaoInput() { 

//     let criandoInput = document.createElement('input');
//     criandoInput.setAttribute("type", 'number');

    
//     criandoInput.id = "board-size";
//     colorPalette.appendChild(criandoInput);


//     let criandoVqv = document.createElement('button');
//     criandoVqv.innerText = 'VQV';
//     criandoVqv.id = "generate-board";
//     colorPalette.appendChild(criandoVqv);


//     console.log(criandoVqv);
    
// }

function recuperaPalette() {
    let coresRecuperadas = [''];
    let palettaRecuperada = [''];
    
    palettaRecuperada = JSON.parse(localStorage.getItem('colorPalette'));

    if (palettaRecuperada != null) {
        for (let i = 0; i <= 4; i += 1) {
            palettaRecuperada = JSON.parse(localStorage.getItem('colorPalette'));
            coresRecuperadas[i] = palettaRecuperada[i];
        
        }
    }  
    stylePalette(coresRecuperadas);
    return coresRecuperadas;
}

function clicaNaPaleta(evento) {
    let corClicada = evento.target.id;
    let seletor = document.querySelector(`#${corClicada}`);

    seletor.classList.add('selected');

    for (let i = 0; i < color.length; i++) {
        if(color[i] !== seletor){
            color[i].classList.remove('selected');  
        }
        
    }
    return seletor;
}

function pintando(evento) {
    let pixelClicado = evento.target.id;
    let cor = document.querySelector('.selected').style.backgroundColor;
    let seletor = document.getElementById(`${pixelClicado}`).style.backgroundColor = cor;
     return
}

function salvandoBoard(seletor){
    let matriz = document.getElementById(`${seletor}`).style.backgroundColor;
        
    localStorage.setItem('pixelBoard', JSON.stringify(matriz));

<<<<<<< HEAD
=======
    salvando();
}

function salvando(){
  
    let matriz = [''];
    for (let lin = 0; lin <= tamanho-1; lin+=1) {
        matriz[lin] = [];
        for (let col = 0; col <= tamanho-1; col++) {
        matriz[lin][col] = document.getElementById(`pixel-${lin+1}.${col+1}`).style.backgroundColor;
        }   
    }
   
    localStorage.setItem('pixelBoard', JSON.stringify(matriz));
}

function recuperaMatriz(){
    let pixel = [''];
    let matrizRecuperada = [''];

    
    matrizRecuperada = JSON.parse(localStorage.getItem('pixelBoard'));

    if (matrizRecuperada != null) {
        let matriz = [''];
        for (let lin = 0; lin <= tamanho-1; lin+=1) {
            matriz[lin] = [];
            for (let col = 0; col <= tamanho-1; col++) {
            matriz[lin][col] = matrizRecuperada[lin][col];
            pixel = document.getElementById(`pixel-${lin+1}.${col+1}`).style.backgroundColor = matriz[lin][col];
        }
        
    }
    }
>>>>>>> 3a1bd69d69c0545c2af1c0e3c4a1068f43cb7350
}



function onLoad() { 
    
    color[0].classList.add('selected');
    recuperaPalette();
    creatMatriz(tamanho);
    recuperaMatriz();
}