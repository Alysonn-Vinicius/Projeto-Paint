let currentColor = 'black'; //cor que vai iniciar;
let desenhar = false; //verificar se está no modo dsneho
let quadro = document.querySelector('#tela');
let areaPintar = quadro.getContext('2d'); //pgando contexto para poder desenhar dentro da tag canvas

let mouseX = 0;

let mouseY = 0;



/** e.pageX //mostrar a posição horizontal do mouse.


        e.pageY //mostra a posicao vertical do mouse. */

//evnts
document.querySelectorAll('.cor').forEach(item => {
    item.addEventListener('click', itemClick);
})
//adicionar o evento de aapert o mouse pra baixo
quadro.addEventListener('mousedown', mouseDownEvent);

//evento do mouse de movimentar
quadro.addEventListener('mousemove', mouseMoveEvent);

//evento qunado soltar o cllick do mouse
quadro.addEventListener('mouseup', mouseUpEvent);

document.querySelector('.limpar').addEventListener('click', clearQuadro);

//functions
function itemClick(e) {
    let cor = e.target.getAttribute('data-color'); //pegar a cor que pegou atrvs do data-color
    currentColor = cor;

    //depois de mudar acor, vamos adicioanr o active no elemtno que esta a cor selecionada

    document.querySelector('.cor.active').classList.remove('active');  //rmove quem estava com active,

    e.target.classList.add('active') //adicion quem esta com ela agr

}

function mouseDownEvent(e) {
    desenhar = true;

    mouseX = e.pageX - quadro.offsetLeft;/* pega o ponto - a posicao da esquerda fora do elemento ate o fim da pagina. */
    mouseY = e.pageY - quadro.offsetTop;
    /*pega o ponto - a posicao da cima do elemento ate o fim da pagina */


}
function mouseMoveEvent(e) {
    if (desenhar) { //se desenhar tiver ativo
        desenhando(e.pageX, e.pageY)
    }
}
function mouseUpEvent() {
    desenhar = false;
}

function desenhando(x, y){
    let pointX = x - quadro.offsetLeft;
    let pointY = y - quadro.offsetTop;

    //desenhar
    areaPintar.beginPath();
    areaPintar.lineWidth = 5; //grossura da linha
    areaPintar.lineJoin = 'round'; //formato da linha
    areaPintar.moveTo(mouseX, mouseY);//mover do ponto a ponto Y
    areaPintar.lineTo(pointX, pointY); //linha
    areaPintar.closePath() //terminar processo de desenho.
    areaPintar.strokeStyle = currentColor; //cor da linha
    areaPintar.stroke();//preencher a linha


    mouseX = pointX;
    mouseY = pointY;
}

function clearQuadro(){
    areaPintar.setTransform(1, 0, 0, 1, 0, 0);
    areaPintar.clearRect(0,0, areaPintar.canvas.width, areaPintar.canvas.height);
    
}