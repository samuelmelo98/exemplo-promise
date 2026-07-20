import { testeAsync,buscarNome } from "./promise.js";
import "./event-loop.js";

console.log("App carregado!");


interface Usuario {
    id: number;
    nome: string;
}

const botao = document.getElementById("btnBuscar") as HTMLButtonElement;
const resultado = document.getElementById("resultado") as HTMLPreElement;
const btnAsync = document.getElementById("btnAsync") as HTMLButtonElement;
const btnPromise = document.getElementById("btnPromise") as HTMLButtonElement;
const btnSemAwait = document.getElementById("btnSemAwait") as HTMLButtonElement;
const btnEventLoop = document.getElementById("btnEventLoop") as HTMLButtonElement;


botao.addEventListener("click", buscarUsuarios);

btnAsync.addEventListener("click", async () => {

    console.log("======================================");
    console.log("Botão 'Teste Async' clicado.");
    console.log("Chamando testeAsync() com await...");
    console.log("O await irá pausar esta função até a Promise ser resolvida.");

    const valor = await testeAsync();
	
	console.log("Continuou...");

    console.log("Promise resolvida.");
    console.log("Valor recebido:", valor);

});

/*
btnPromise.addEventListener("click", async () => {

    console.log("======================================");
    console.log("Botão 'Teste Promise' clicado.");
    console.log("Chamando buscarNome()...");
    console.log("Enquanto a Promise estiver PENDING, o await ficará aguardando.");

    const nome = await buscarNome();
	

    console.log("Promise resolvida.");
    console.log("Valor recebido:", nome);

});*/

/*
btnPromise.addEventListener("click", async () => {

    console.log("==================================");
    console.log("Início da função");

    const nome = await buscarNome();

    console.log("A Promise terminou.");
    console.log("Nome:", nome);

    console.log("Fim da função");

});*/

btnPromise.addEventListener("click", () => {

    console.log("Início");

    buscarNome().then(nome => {
        console.log("Promise terminou:", nome);
    });

    let contador = 1;

    const intervalo = setInterval(() => {

        console.log("JavaScript continua trabalhando...", contador++);

        if (contador > 5) {
            clearInterval(intervalo);
        }

    }, 500);

    console.log("Fim da função");

});

btnSemAwait.addEventListener("click", () => {

    console.log("==================================");
    console.log("Início da função");

    const promise = buscarNome();

    console.log("A Promise foi criada.");
    console.log("O JavaScript NÃO ficou esperando.");
    console.log("Continua executando normalmente...");
	
	for(var x = 0; x <10; x++){
		console.log(x);
	}
	
	 console.log("Fim da função");

    promise.then(nome => {
        console.log("Promise terminou!");
        console.log("Nome:", nome);
    });

});

btnEventLoop.addEventListener("click", () => {

    console.log("Clique no botão Event Loop");

});














async function buscarUsuarios(): Promise<void> {

    try {

        const response = await fetch("http://localhost:8080/api/usuarios");

        if (!response.ok) {
            throw new Error(`Erro HTTP ${response.status}`);
        }

        const usuarios: Usuario[] = await response.json();

        resultado.textContent = JSON.stringify(usuarios, null, 4);

    } catch (error) {

        resultado.textContent = String(error);

    }
	
	console.log(btnAsync);
console.log(btnPromise);

}