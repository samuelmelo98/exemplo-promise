
export async function testeAsync(): Promise<string> {

    console.log("===== EXEMPLO: async =====");
    console.log("1. Esta função foi declarada com 'async'.");
    console.log("2. Isso significa que ela SEMPRE retorna uma Promise.");
    console.log("3. Mesmo retornando uma string, o JavaScript a encapsula em uma Promise.");
    console.log("4. Executando o código da função...");

    return "Samuel";

}

export function buscarNome(): Promise<string> {

    console.log("===== EXEMPLO: Promise =====");
    console.log("1. Criando uma Promise...");
    console.log("2. Estado atual: PENDING (aguardando conclusão).");

    return new Promise((resolve) => {

        console.log("3. Executor da Promise iniciado.");
        console.log("4. Simulando uma operação demorada (3 segundos)...");

        setTimeout(() => {

            console.log("5. Operação concluída.");
            console.log("6. Chamando resolve('Samuel').");
            console.log("7. A Promise muda de PENDING para FULFILLED.");

            resolve("Samuel");

        }, 3000);

    });

}
