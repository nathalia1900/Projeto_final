let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let graficoFunil;

function cadastrarIdeia(){

let nome = document.getElementById("nomeProduto").value;
let responsavel = document.getElementById("responsavel").value;
let descricao = document.getElementById("descricao").value;

if(!nome || !responsavel){
alert("Preencha os campos obrigatórios");
return;
}

let produto={
id:Date.now(),
nome,
responsavel,
descricao,
status:"Ideia",
versao:1,
dataCriacao:new Date().toISOString()
};

produtos.push(produto);

salvar();
atualizarTela();
limparCampos();
}

function atualizarTela(){

let listaProcesso=document.getElementById("listaProcesso");
let listaAprovados=document.getElementById("listaAprovados");
let listaDescartados=document.getElementById("listaDescartados");

listaProcesso.innerHTML="";
listaAprovados.innerHTML="";
listaDescartados.innerHTML="";

let total=0;
let aprovados=0;
let descartados=0;
let emProcesso=0;

produtos.forEach(produto=>{

total++;

let item=document.createElement("li");

item.innerHTML=`
<strong>${produto.nome}</strong><br>
Responsável: ${produto.responsavel}<br>
Versão: V${produto.versao}<br>
Status: ${produto.status}<br><br>

<button onclick="mudarStatus(${produto.id},'Em Desenvolvimento')">Desenvolver</button>
<button onclick="mudarStatus(${produto.id},'Em Teste')">Testar</button>
<button onclick="mudarStatus(${produto.id},'Aprovado')">Aprovar</button>
<button onclick="novaVersao(${produto.id})">Nova Versão</button>
<button onclick="descartar(${produto.id})" class="descartar">Descartar</button>
`;

if(produto.status==="Aprovado"){
listaAprovados.appendChild(item);
aprovados++;
}

else if(produto.status==="Descartado"){
listaDescartados.appendChild(item);
descartados++;
}

else{
listaProcesso.appendChild(item);
emProcesso++;
}

});

document.getElementById("totalProdutos").innerText=total;
document.getElementById("emProcesso").innerText=emProcesso;
document.getElementById("aprovados").innerText=aprovados;
document.getElementById("descartados").innerText=descartados;

gerarDashboard(emProcesso,aprovados,descartados);
}

function mudarStatus(id,novoStatus){

produtos=produtos.map(p=>{
if(p.id===id)p.status=novoStatus;
return p;
});

salvar();
atualizarTela();
}

function descartar(id){

if(confirm("Deseja realmente descartar?")){

produtos=produtos.map(p=>{
if(p.id===id)p.status="Descartado";
return p;
});

salvar();
atualizarTela();
}
}

function novaVersao(id){

produtos=produtos.map(p=>{
if(p.id===id)p.versao++;
return p;
});

salvar();
atualizarTela();
}

function salvar(){
localStorage.setItem("produtos",JSON.stringify(produtos));
}

function limparCampos(){
document.getElementById("nomeProduto").value="";
document.getElementById("responsavel").value="";
document.getElementById("descricao").value="";
}

function gerarDashboard(processo,aprovados,descartados){

if(graficoFunil) graficoFunil.destroy();

graficoFunil=new Chart(document.getElementById("graficoFunil"),{
type:'doughnut',
data:{
labels:['Em Processo','Aprovados','Descartados'],
datasets:[{
data:[processo,aprovados,descartados],
backgroundColor:['#0066cc','#28a745','#cc0000']
}]
}
});
}

atualizarTela();