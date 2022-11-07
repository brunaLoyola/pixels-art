let coresPadrao = ['#000000', '#D718B6', '#FF09BC', '#21E3C4'];
let colorPalette = document.querySelector('#color-palette');


creatElement();

const color = document.querySelectorAll('#color-palette .color')

stylePalette();
buttonColorsRandom();

let clique = document.querySelector('.button-random-color');

clique = addEventListener('click', () => {
    for (let i = 0; i < 4; i+=1) {

    coresPadrao[i] = geradorDeCores();
}
    stylePalette();
    console.log(coresPadrao);
});

function creatElement() {
    for (let i = 0; i < coresPadrao.length; i+=1) {
        let criandoCores = document.createElement("div");
        criandoCores.innerText = ' ';
        criandoCores.className = "color";
        colorPalette.appendChild(criandoCores);  
        // console.log(criandoCores);
    }
}

function stylePalette() { 

    color[0].style.border = '1px solid black';
    color[0].style.padding = '50px '
    color[0].style.display = 'inline-block'
    color[0].style.margin = '5px';
    color[0].style.backgroundColor = "#000000";
    
    for (let i = 1; i < color.length; i+=1) {
        color[i].style.border = '1px solid black';
        color[i].style.padding = '50px '
        color[i].style.display = 'inline-block'
        color[i].style.margin = '5px';
        color[i].style.backgroundColor = coresPadrao[i];

    }

    colorPalette.style.textAlign = 'center';

}

function buttonColorsRandom() { 
    let criandoBotao = document.createElement("button");
    
    criandoBotao.innerText = 'Cores aleatórias';
    criandoBotao.id = "button-random-color";
    colorPalette.appendChild(criandoBotao);
    // console.log(criandoBotao);

    //CSS
    criandoBotao.style.padding = '10px';
    criandoBotao.style.textAlign = 'center';
    criandoBotao.style.fontSize = '20px';
    criandoBotao.style.display = 'flex';
    criandoBotao.style.marginLeft = 'auto';
    criandoBotao.style.marginRight = 'auto';
    criandoBotao.style.backgroundColor = '#5F1A1F';
    criandoBotao.style.color = '#FFFF';
    criandoBotao.style.fontFamily = 'fantasy';

    // console.log(criandoBotao);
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