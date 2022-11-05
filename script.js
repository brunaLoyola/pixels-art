let cores = ["#000000", "#191970", "#4682B4", "	#006400"];
let colorPalette = document.querySelector("#color-palette");

creatElement();

let color = document.querySelectorAll("#color-palette .color")

stylePalette();
buttonColorsRandom();

function creatElement() {
    for (let i = 0; i < cores.length; i+=1) {
        let criandoCores = document.createElement("div");
        criandoCores.innerText = ' ';
        criandoCores.className = "color";
        colorPalette.appendChild(criandoCores);  
        // console.log(criandoCores);
    }
}

function stylePalette() { 

    for (let i = 0; i < color.length; i+=1) {

        color[i].style.border = '1px solid black';

        color[i].style.padding = '50px '

        color[i].style.display = 'inline-block'

        color[i].style.margin = '5px';

        color[i].style.backgroundColor = cores[i];

    }

    colorPalette.style.textAlign = 'center';

}

function buttonColorsRandom() { 
    let criandoBotao = document.createElement("button");
    
    criandoBotao.innerText = 'Cores aleatórias';
    criandoBotao.id = "button-random-color";
    colorPalette.appendChild(criandoBotao);
    console.log(criandoBotao);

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



}


function geradorDeCores() {
    
  const letters = '0123456789ABCDEF';
  let color = '#';
  
  for (let i = 0; i < 6; i++) {
    color += letters[Math.floor(Math.random() * 16)];
  }
  
  return color;
}