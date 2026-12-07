const seletorProduto = document.querySelector("#produto-escolhido");
const campoQuantidade = document.querySelector("#quantidade");
const avaliacao = document.querySelector("#avaliacao");
const valorAvaliacao = document.querySelector("#valor-avaliacao");
const formatoMoeda = valor => valor.toLocaleString("pt-BR", {style:"currency", currency:"BRL"});

function atualizarResumo(){
  const opcao = seletorProduto.options[seletorProduto.selectedIndex];
  const preco = Number(opcao.dataset.preco || 0);
  const quantidade = Math.max(1, Number(campoQuantidade.value) || 1);
  document.querySelector("#resumo-produto").textContent = opcao.value || "Não selecionado";
  document.querySelector("#resumo-quantidade").textContent = quantidade;
  document.querySelector("#resumo-unitario").textContent = formatoMoeda(preco);
  document.querySelector("#resumo-total").textContent = formatoMoeda(preco * quantidade);
}

seletorProduto.addEventListener("change", atualizarResumo);
campoQuantidade.addEventListener("input", atualizarResumo);
avaliacao.addEventListener("input", () => valorAvaliacao.textContent = `${avaliacao.value}/10`);

const produtoUrl = new URLSearchParams(window.location.search).get("produto");
if(produtoUrl){
  const opcao = [...seletorProduto.options].find(item => item.value === produtoUrl);
  if(opcao) seletorProduto.value = opcao.value;
}
atualizarResumo();

document.querySelector("#form-compra").addEventListener("submit", event => {
  event.preventDefault();
  if(!event.currentTarget.reportValidity()) return;
  const nome = document.querySelector("#nome").value.trim();
  const produto = seletorProduto.value;
  document.querySelector("#mensagem-compra").textContent = `Pedido simulado com sucesso, ${nome}! Produto: ${produto}. Nenhum pagamento foi realizado.`;
  document.querySelector("#mensagem-compra").scrollIntoView({behavior:"smooth", block:"nearest"});
});
