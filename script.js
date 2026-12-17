const botao = document.querySelector(".botao-gerar");
const endereco = "https://text.pollinations.ai/";

async function gerarCodigo() {
    const textoUsuario = document.querySelector(".caixa-texto").value.trim();
    const blocoCodigo = document.querySelector(".bloco-codigo");
    const resultadoCodigo = document.querySelector(".resultado-codigo");

    if (!textoUsuario) {
        blocoCodigo.textContent = "Descreva o que você quer gerar.";
        resultadoCodigo.srcdoc = "";
        return;
    }

    botao.disabled = true;
    blocoCodigo.textContent = "Gerando código...";
    resultadoCodigo.srcdoc = "";

    try {
        const resposta = await fetch(endereco, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                messages: [
                    {
                        role: "system",
                        content: "Você é um gerador de código para previews. Responda somente com um documento HTML completo, incluindo o CSS dentro de uma tag style. Não use markdown nem cercas de código."
                    },
                    {
                        role: "user",
                        content: textoUsuario
                    }
                ]
            })
        });

        const conteudo = await resposta.text();

        if (!resposta.ok) {
            throw new Error(conteudo || `A API respondeu com o status ${resposta.status}.`);
        }

        const resultado = conteudo
            .trim()
            .replace(/^```(?:html)?\s*/i, "")
            .replace(/\s*```$/, "");

        if (!resultado) {
            throw new Error("A API não retornou nenhum código. Tente novamente.");
        }

        blocoCodigo.textContent = resultado;
        resultadoCodigo.srcdoc = resultado;
    } catch (erro) {
        blocoCodigo.textContent = `Não foi possível gerar o código: ${erro.message}`;
        console.error(erro);
    } finally {
        botao.disabled = false;
    }
}

botao.addEventListener("click", gerarCodigo);