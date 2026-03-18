let chocolates = [
{
    nome: "Ovo de páscoa premium",
    tipo: "Chocolate ao leite",
    peso: 300,
    preco: 45.90,
    quantidade: 15,
},
{
    nome: "Coelho de chocolate",
    tipo: "Chocolate Branco",
    peso: 150,
    preco: 20.00,
    quantidade: 20,
},
{
    nome: "Ovo trufado",
    tipo: "Chocolate meio amargo",
    peso: 250,
    preco: 30.00,
    quantidade: 10 ,
}
];
 
// ================================
//pegando o selementods do html
 
const btnAdicionar = document.getElementById("btnAdicionar");
const modal = document.getElementById("modal");
const fecharModal = document.getElementById("fecharModal");
const formChocolate = document.getElementById("formChocolate");
const listaChocolates = document.getElementById("listaChocolates");
const tituloModal = document.getElementById("tituloModal");
const btnCancelar  =document.getElementById("btnCancelar");
const indiceEdicao = document.getElementById("indiceEdicao")
const inputNome = document.getElementById("nome");
const inputPeso = document.getElementById("peso");
const inputPreco = document.getElementById("preco");
const inputQuantidade = document.getElementById("quantidade");
const inputTipo = document.getElementById("tipo");
 
//abrir modal
function abrirModal() {
    modal.classList.remove("hidden");
}
 
//fechar modal
function fecharOModal() {
    modal.classList.add("hidden");
    limparFormulario();
}
 
//limpar formulario
function limparFormulario() {
    indiceEdicao.value = "";
    inputNome.value = "";
    inputPeso.value = "";
    inputPreco.value = "";
    inputQuantidade.value = "";
    tituloModal.textContent = "Adicionar chocolate";
    inputTipo.value = "";
}
 
//formatar a moeda
 
function formatarMoeda(valor){
    return valor.toLocaleString("pt-BR",{
        style: "currency",
        currency: "BRL"
 });
}
 
//RENDERIZAR CHOCOLATES
 
function renderizarChocolates(){
listaChocolates.innerHTML=""; //limpar a area anttes de redesenhar
chocolates.forEach(function(chocolate, indice){
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
    <div class = "card-top">
        <div>
            <h3>${chocolate.nome} </h3>
            <p class="card-subtitle">${chocolate.tipo} </p>
        </div>
        <div class="card-actions">
        <button class = "icon-btn-editar" onclick="editarChocolate(${indice})">✏️</button>
        <button class = "icon-btn-excluir" onclick="excluirChocolate(${indice})">🗑️</button>
        </div>
    </div>
    <div class = "badges">
    <span class = "badge">${chocolate.peso}g</span>
    <span class = "badge">${formatarMoeda(chocolate.preco)}g</span>
    <span class = "badge"> Qtd:${chocolate.quantidade}</span>
    </div>
    `;//montagem html
listaChocolates.appendChild(card); //colocar o card na tela
});
}
 
//editar chocolateds
 
function editarChocolate(indice){
    const chocolate = chocolates[indice]
    tituloModal.textContent = "Editar chocolate";
    indiceEdicao.value = indice;
 
    inputNome.value = chocolate.nome;
    inputTipo.value = chocolate.tipo;
    inputPeso.value = chocolate.peso;
    inputPreco.value = chocolate.preco;
    inputQuantidade.value = chocolate.quantidade;
 
    abrirModal();
}
 
//excluir chocolates
 
function excluirChocolate(indice){
    const confirmar = confirm("Deseja realmente excluir este chocolate?");
 
    if(!confirmar){
        return; //sai da funcao se cancelar
    }
 
    chocolates.splice(indice, 1);
    renderizarChocolates(); //atuaizar a tela
}
 
// adicionar chocolate
 
btnAdicionar.addEventListener("click", function(){
limparFormulario();
abrirModal();
});
 
//fechar modal (X)
 
fecharModal.addEventListener("click", function(){
    fecharOModal();
});
 
//cancelar modfal
 
btnCancelar.addEventListener("click", function(){
    fecharOModal();
});
 
//clicando fora para cancela
 
window.addEventListener("click", function(event){
    if(event.target === modal){
       fecharOModal();
    }
});
 
// botao salvar
 
formChocolate.addEventListener("submit", function(event){
    event.preventDefault();
 
        const novochocolate = {
    nome: inputNome.value,
    tipo: inputTipo.value,
    peso: Number(inputPeso.value),
    preco: Number(inputPreco.value),
    quantidade: Number(inputQuantidade.value)
     };
     if(indiceEdicao.value ===""){
        chocolates.push(novochocolate);
     }
     else{
        chocolates[indiceEdicao.value] = novochocolate; // atualiza p item existente
     }
 
     renderizarChocolates();
     fecharOModal();
});
 
renderizarChocolates();