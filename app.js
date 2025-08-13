let listaNomes = [];
let lista = document.querySelector('#listaAmigos');
let resultado = document.querySelector('#resultado');


function adicionarAmigo(){
    let nome = document.querySelector('#amigo').value;
    if(!nome){
        alert('Por favor, insira um nome');
    }else{
        let item = document.createElement('li');
        item.textContent = nome;
        lista.appendChild(item);
        listaNomes.push(nome);
    }
    
    limparCampo();    
}

function limparCampo(){
    entrada = document.querySelector('input');
    entrada.value = '';
}

function sortearAmigo(){
    let elementos = listaNomes.length;
    if(!elementos){
        alert('Por favor, insira um nome');
    } else{
        // console.log('Tamanho da lista: ' + listaNomes.length);
        let nomeSorteado =  parseInt(Math.random() * elementos );
        // console.log('Número sorteado: ' + nomeSorteado);
    
        resultado.innerHTML = `O amigop secreto sorteado é: ${listaNomes[nomeSorteado]}`;
    }
    
}
