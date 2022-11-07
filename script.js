let coresPadrao = ['#000000', '#D718B6', '#FF09BC', '#21E3C4'];
let colorPalette = document.querySelector('#color-palette');
let body = document.querySelector('body');


let corFundo = '#ffffff';

creatElement();

const color = document.querySelectorAll('#color-palette .color')

stylePalette(coresPadrao);
buttonColorsRandom();

criandoBoard();
let quadro = document.querySelector('#pixel-board');

creatMatriz();


const pixel = document.querySelectorAll('div .pixel');

console.log(pixel);

let clique = document.querySelector('#button-random-color');
clique.addEventListener('click', () => {
    let coresAleatorias = [''];
    for (let i = 0; i < 4; i+=1) {

    coresAleatorias[i] = geradorDeCores();
}
    stylePalette(coresAleatorias);
    
    localStorage.setItem('colorPalette', coresAleatorias);
    
    
});

// window.addEventListener('load', function () {
    
    

//         coresRecuperadas = recuperaPalette();
    
//         stylePalette(coresRecuperadas);
    
//         console.log(coresRecuperadas);
    
// });

function creatElement() {
    for (let i = 0; i < coresPadrao.length; i+=1) {
        let criandoCores = document.createElement("div");
        criandoCores.innerText = ' ';
        criandoCores.className = "color";
        colorPalette.appendChild(criandoCores);  
        // console.log(criandoCores);
    }
}

function creatMatriz() {
    let matriz = [''];
    
    for (let lin = 0; lin <= 4 ; lin++) {
        matriz[lin] = [];
        for (let col = 0; col <= 4; col++) {
        matriz[lin][col]= document.createElement("div");
        matriz[lin][col].innerText = ' ';
        matriz[lin][col].className = "pixel";
        quadro.appendChild(matriz[lin][col]);
        }
    
    }
    console.log(matriz);

}

function criandoBoard() { 
        let board= document.createElement("div");
        board.innerText = ' ';
    board.id = 'pixel-board';
        body.appendChild(board);  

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

function buttonColorsRandom() { 
    //Criando Botão
    let criandoBotao = document.createElement("button");
    criandoBotao.innerText = 'Cores aleatórias';
    criandoBotao.id = "button-random-color";
    colorPalette.appendChild(criandoBotao);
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

// function recuperaPalette() {

//     let recuperado = [''];

//     let palettaRecuperada = localStorage.getItem('colorPalette');
    
    
//         recuperado = palettaRecuperada;
        
    
//     return recuperado;
// }