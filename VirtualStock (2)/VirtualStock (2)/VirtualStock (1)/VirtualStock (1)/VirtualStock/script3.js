const usuario = JSON.parse(localStorage.getItem("usuarioLogado"));

if (!usuario){

window.location.href = "login.html";

}

let produtos = JSON.parse(localStorage.getItem("produtos")) ||[];
let movimentacoes = JSON.parse(localStorage.getItem("movimentacoes")) ||[];

const selectProduto = document.getElementById("produto");
const formulario = document.getElementById("formulario");
const listaTabela = document.getElementById("lista");

produtos.forEach(function(p) { selectProduto.innerHTML += `
    
    <option value="${p.codigo}">${p.nome} (Estoque: ${p.quantidade})</option>
    
    ` })



    function atualizarCards(){

        let totalCompras = 0;
        let totalVendas = 0;
        let totalEstoque = 0;

        movimentacoes.forEach(function(m) { 
            
            if (m.tipo === "Compra"){
            
            totalCompras += Number(m.quantidade);
            
            } else{
                
                totalVendas += Number(m.quantidade);
                
                }
            
            })

        produtos.forEach(function(p) { totalEstoque += Number(p.quantidade); });

            document.getElementById("compras").textContent = totalCompras + " un.";
		    document.getElementById("vendas").textContent = totalVendas + " un.";
		    document.getElementById("estoque").textContent = totalEstoque + " un.";


    }

    atualizarCards();

    formulario.addEventListener("submit", function(event) { 
        event.preventDefault();

        const codigoSelecionado = selectProduto.value;
        const quantidade = Number(document.getElementById("quantidade").value);
        const tipo = document.getElementById("tipo").value;

        const produtoEncontrado = produtos.find(p => p.codigo === codigoSelecionado);

        if(tipo === "Compra"){

            produtoEncontrado.quantidade = Number(produtoEncontrado.quantidade) + quantidade;

        }else if( tipo === "Venda"){

            if (quantidade > Number(produtoEncontrado.quantidade)) { alert("Estoque insuficiente!"); return;}

            else{ produtoEncontrado.quantidade = Number(produtoEncontrado.quantidade) - quantidade;}
        }

         localStorage.setItem("produtos", JSON.stringify(produtos));

         movimentacoes.unshift({ produto: produtoEncontrado.nome, codigo: produtoEncontrado.codigo, tipo: tipo, quantidade: quantidade, data: new Date().toLocaleDateString("pt-BR") });

         localStorage.setItem("movimentacoes", JSON.stringify(movimentacoes));

         window.location.reload();


     })

    function mostrarTabela(){

        listaTabela.innerHTML = "";
        let totalMostrados = 0;
        const textoBusca = document.getElementById("pesquisa").value.toLowerCase();
        const tipoFiltro = document.getElementById("filtro").value;

        movimentacoes.forEach(function(m, index) { 

            const bateNome = m.produto.toLowerCase().includes(textoBusca);
            const bateTipo = tipoFiltro === "todos" || m.tipo === tipoFiltro;

            if (bateNome && bateTipo) {

                totalMostrados++;

                listaTabela.innerHTML += `
                    
                    <tr>
            <td>${m.data}</td>
            <td>${m.produto}</td>
            <td>${m.tipo}</td>
            <td>${m.quantidade} un.</td>
                
            <td><button type="button" class="btn-excluir-mov" data-index="${index}">Excluir</button></td>

               </tr>
                
                
                
                `

                


            }


        })

        document.getElementById("resultado").textContent = "Mostrando " + totalMostrados + " registros";

        document.querySelectorAll(".btn-excluir-mov").forEach(function(botao) {


             botao.addEventListener("click", function() {
        
        if (confirm("Deseja excluir esta movimentação?")){

        const indice = Number(botao.getAttribute("data-index"));

        const novaLista = movimentacoes.filter((_, i) => i !== indice);

        localStorage.setItem("movimentacoes", JSON.stringify(novaLista));

        window.location.reload();
        
        
        }})




        })

       
    }

    document.getElementById("pesquisa").addEventListener("input", mostrarTabela);
    document.getElementById("filtro").addEventListener("change", mostrarTabela);
    mostrarTabela();