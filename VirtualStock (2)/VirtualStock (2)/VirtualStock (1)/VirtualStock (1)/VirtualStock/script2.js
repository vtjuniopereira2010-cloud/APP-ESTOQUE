const formulario = document.getElementById("formProduto");

formulario.addEventListener("submit", function(event) {
  event.preventDefault();

  const nome = document.getElementById("nome").value;
  const codigo = document.getElementById("codigo").value;
  const categoria = document.getElementById("categoria").value;
  const preco = document.getElementById("preco").value;
  const quantidade = document.getElementById("quantidade").value;
  const descricao = document.getElementById("descricao").value;
  const imagem = document.getElementById("imagem").files[0];

  const resultado = document.getElementById("resultado");

  resultado.innerHTML = `
    <h2>Produto cadastrado!</h2>
    <p><strong>Nome:</strong> ${nome}</p>
    <p><strong>Código:</strong> ${codigo}</p>
    <p><strong>Categoria:</strong> ${categoria}</p>
    <p><strong>Preço:</strong> R$ ${preco}</p>
    <p><strong>Quantidade:</strong> ${quantidade}</p>
    <p><strong>Descrição:</strong> ${descricao}</p>
  `;

  if (imagem) {
    const visualizacao = document.createElement("img");
    visualizacao.src = URL.createObjectURL(imagem);
    visualizacao.style.width = "150px";
    resultado.appendChild(visualizacao);
  }


function salvarProduto(imagemBase64){

    const produtos = JSON.parse(localStorage.getItem("produtos")) || [];

    produtos.push({ nome, codigo, categoria, preco, quantidade, descricao, imagem: imagemBase64 });

    localStorage.setItem("produtos", JSON.stringify(produtos));

    alert("Produto cadastrado com sucesso!")

    window.location.href = "index.html";

}

    const leitor = new FileReader();
    leitor.onload = function() { salvarProduto(leitor.result); };
    leitor.readAsDataURL(imagem);

});

