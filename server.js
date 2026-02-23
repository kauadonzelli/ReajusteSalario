const express = require("express");
const app = express();

/*boa noite professor, algumas coisas vou comentar no codigo para explicar o que cada parte faz, mas basicamente esse é um servidor
web simples usando o framework Express. Ele tem duas rotas principais: a rota raiz ("/") que exibe um formulário para
o usuario preencher seus dados, e a rota "/calcular" que recebe os dados do formulario, valida as entradas,
calcula o novo salario com base na idade e sexo do usuario, e exibe o resultado.Os dados aparecem na URL e,
caso o usuário altere manualmente algum valor,o servidor processa novamente as informações e recalcula o resultado automaticamente.*/
app.get("/", (req, res) => {

    res.send(`
        <h1>Sistema de Reajuste Salarial</h1>

        <form action="/calcular" method="GET">
            
            <label>Idade:</label><br>
            <input type="number" name="idade" required><br><br>

            <label>Sexo:</label><br>
            <select name="sexo" required>
                <option value="M">Masculino</option>
                <option value="F">Feminino</option>
            </select><br><br>

            <label>Salário:</label><br>
            <input type="number" step="0.01" name="salario" required><br><br>

            <label>Ano de Contratação:</label><br>
            <input type="number" name="anoContratacao" required><br><br>

            <button type="submit">Calcular</button>
        </form>
    `);
});

app.get("/calcular", (req, res) => {

    let { idade, sexo, salario, anoContratacao } = req.query;

    idade = Number(idade);
    salario = Number(salario);
    anoContratacao = Number(anoContratacao);

    const anoAtual = new Date().getFullYear();
    const tempoEmpresa = anoAtual - anoContratacao;


    /*isso é um if gigante pra validar os dados de entrada,
    caso o usuario informe algo errado ou deixe algum campo vazio, ele vai receber
    uma mensagem de erro e um link para voltar a pagina inicial*/
    if (
        !idade || !sexo || !salario || !anoContratacao ||
        idade < 18 || idade > 100 ||
        salario <= 0 ||
        anoContratacao < 1960 ||
        anoContratacao > anoAtual
    ) {
        return res.send(`
            <h2>Dados inválidos!</h2>
            <a href="/">Voltar</a>
        `);
    }

    let percentual = 0;
    let desconto = 0;
    let acrescimo = 0;

    /*aqui é a logica para calcular o percentual de reajuste, o desconto e o acrescimo
    com base na idade e sexo do usuario. O percentual é aplicado ao salario para calcular o novo salario,
    depois o desconto é subtraido e o acrescimo é adicionado para chegar no valor final do novo salario*/

    if (idade >= 18 && idade <= 39) {

        if (sexo === "M") {
            percentual = 10;
            desconto = 10;
            acrescimo = 17;
        } else {
            percentual = 8;
            desconto = 11;
            acrescimo = 16;
        }

    } else if (idade >= 40 && idade <= 69) {

        if (sexo === "M") {
            percentual = 8;
            desconto = 5;
            acrescimo = 15;
        } else {
            percentual = 10;
            desconto = 7;
            acrescimo = 14;
        }

    } else if (idade >= 70 && idade <= 99) {

        if (sexo === "M") {
            percentual = 15;
            desconto = 15;
            acrescimo = 13;
        } else {
            percentual = 17;
            desconto = 17;
            acrescimo = 12;
        }
    }

    let novoSalario = salario + (salario * percentual / 100);
    novoSalario = novoSalario - desconto + acrescimo;

    //aqui mostra o resultado para o usuario, incluindo os dados que ele informou e o novo salario calculado
    res.send(`
        <h1>Resultado</h1>

        <p><strong>Você informou:</strong></p>
        <p>Idade: ${idade}</p>
        <p>Sexo: ${sexo}</p>
        <p>Salário: R$ ${salario.toFixed(2)}</p>
        <p>Ano de Contratação: ${anoContratacao}</p>
        <p>Tempo na empresa: ${tempoEmpresa} anos</p>

        <hr>

        <p><strong>Novo Salário:</strong> R$ ${novoSalario.toFixed(2)}</p>

        <br>
        <a href="/">Voltar</a>
    `);
});

/*
No Vercel não utilizamos app.listen(), pois a própria plataforma 
é responsável por iniciar o servidor. 

Por isso, usamos "module.exports = app" para exportar a aplicação 
e permitir que o Vercel execute o servidor automaticamente.
(aprendi pesquisando na internet)
*/
module.exports = app;