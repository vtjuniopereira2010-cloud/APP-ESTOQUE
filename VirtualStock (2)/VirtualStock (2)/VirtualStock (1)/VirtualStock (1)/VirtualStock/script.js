const botaoMenu = document.querySelector("#menu button")
const opcoes  = document.querySelector("#opcoes")

function abrirMenu(){
    opcoes.classList.toggle('ativado')
    }

botaoMenu.addEventListener("click", abrirMenu);

const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));

    if(usuario){

        document.getElementById("nomeUsuario").textContent = usuario.nome;

    }else{

        window.location.href = "login.html"

    }

const botaoSair = document.getElementById("btnSair")

    function sairConta(){

        localStorage.removeItem("usuarioLogado");

        window.location.href = "login.html";


    }

    botaoSair.addEventListener("click", sairConta)


const botaoExcluir = document.getElementById("btnExcluir")

    function excluirConta(){

         const certeza = confirm("Tem certeza que deseja excluir sua conta permanentemente?");

        if(certeza){

            const lista = JSON.parse(localStorage.getItem("usuarios")) || [];

            const novaLista = lista.filter(u => u.email !== usuario.email);

            localStorage.setItem("usuarios", JSON.stringify(novaLista));
            localStorage.removeItem("usuarioLogado");

            window.location.href = "login.html"

        }

    }

    botaoExcluir.addEventListener("click", excluirConta )



const produtos = JSON.parse(localStorage.getItem("produtos")) ||[];
const caixaEstoques = document.getElementById("caixa-estoques");

produtos.forEach(function(produto, index) { caixaEstoques.innerHTML += `
    <div class="cartao">
	<figure>
	<img src="${produto.imagem}" alt="${produto.nome}">
	<figcaption><strong>${produto.nome}</strong><br>Qtd: ${produto.quantidade} | R$ ${produto.preco} <button type="button" class="btn-excluir-produto" data-index="${index}">Excluir</button> </figcaption>
	</figure>
    
	</div>
`})

const botoesExcluir = document.querySelectorAll(".btn-excluir-produto");

botoesExcluir.forEach(function(botao) { botao.addEventListener("click", function() {

if (confirm("Deseja excluir este produto?")){
    const indice = Number(botao.getAttribute("data-index"));
    const novaLista = produtos.filter((_, i) => i !== indice);
    localStorage.setItem("produtos", JSON.stringify(novaLista));
    window.location.reload()
}


 })})



const botaoAdicionarEstoque = document.getElementById("btnAdicionarEstoque");

function adicionarEstoque(){
    window.location.href = "produtos.html";
}

botaoAdicionarEstoque.addEventListener("click", adicionarEstoque);

const campoBusca = document.getElementById("busca");

function filtrarEstoques() {
    const termo = campoBusca.value.toLowerCase();
    const cartoes = document.querySelectorAll("#caixa-estoques .cartao");

    cartoes.forEach(function(cartao, index) {
        if (index === 0) return;

        const titulo = cartao.querySelector("strong").textContent.toLowerCase();

        if (titulo.includes(termo)) {
            cartao.style.display = "block";
        } else {
            cartao.style.display = "none";
        }
    });
}

campoBusca.addEventListener("input", filtrarEstoques);
