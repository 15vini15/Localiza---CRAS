let filtroAtual = 'todos';

// CADASTRE AQUI TODAS AS LOCALIDADES
const baseCras = {
    "CRAS 1": {
        ruas: ["Luiz Jorge","03 de maio", "Augusto Goveia", "Coronel Rocha", "Coronel Romão Sampaio", "Coronel Luiz Aires", "Doutor Silva The", "Doutor José Vieira", "Francisco Roriz", "Leonel Alencar", "Jesus Coutinho", "João Pereira de Souza", "Madre Ana Couto", "Otaviano Alves Feitosa", "Padre João Bandeira", "Padre Miguel Coelho", "Professora Ligia Aires", "Professor Uruba", "Santa Luzia", "São Francisco", "Santa Terezinha", "Teodomiro Filgueira Sampaio", "Vereador Sidenir pereira", "Zenith Alves Feitosa", "Alzir de Souza Galvão", "Acadêmico Valdomiro Luciano", "Doutor Miguel Oliveira", "José Filgueira e Silva - Frei Damião", "03 de Janeiro", "Argemiro Leite de Oliveira - Vilinha", "Almir Leite de Oliveira - Vilinha", "Prudêncio Piancó", "Jonas Vieira - Frei Damião", "Maria Ilza Pereira de Morais - Frei Damião ", "José Pinto", "Odilon Leite", "Doutor Napoleão Neves da Luz - Vilinha", "Padre Cicero - Frei Damião", "Jonas Mauricio - Frei Damião", "Avenida Dona Ledite Sampaio", "Júlio Couto Roriz", "Antônio Roriz", "Francisco Antônio Costa", "José Iro Emídio", "Maria Alba Monteiro", "Euclides Fonseca", "Travessa Ledite Neves Sampaio", "Claúdio Couto Lóssio", "Maria Marlene Linhares Feitoa", "Maria Ilza Pereira de Moraes", "Napoleão Neves Aires Sampaio Alencar", "Jonas Vieira dos Santos", "Padre Cicero", "Vereador Pedro Júlio de Souza", "Cláudio Otoni de Sá Roriz", "Waldemir Roriz", "Eloi de Sá Sampaio", "Alzir Galvão", "Maestro José Linhares"],
        bairros: ["Frei Damião", "Vila Santa Terezinha", "Vilinha"], // ADICIONADO
        sitios: ["Alto dos Medeiros", "Belo Horizonte", "Boa Vista", "Braz", "Cruz", "Cacimbas", "Calugi","Calugy", "Coqueiros", "Cafundó", "Gravatá", "Jardim", "Laranjeiras", "São Paulo de Cumbe", "Cabeça dos Negros"],
        serras: ["Areias", "Boa vista", "Boca da Mata", "Gravatá", "Jatobá", "Cotovelo"],
        distritos: ["Horizonte", "Cacimbas"]
    },
    "CRAS 2": {
        ruas: ["Acadêmico Luís Aires", "Avenida Wilson Roriz", "Jonas Maurício", "José Couto", "Maria Balbino", "Rua 106", "Rua 108", "Rua 110", "Rua 112", "Rua 114", "07 de Setembro", "Sete de Setembro", "Vereador Aluísio Coutinho", "Vereador Miguel Paulo", "Vereador Senhor Matias", "Walter Roriz", "Vanda Maria Pereira da Luz", "Avenida Senhor da Luz"],
        bairros: ["Cohab 1", "Cohab 2"], // ADICIONADO
        sitios: ["Açude Novo", "Amargosos", "Apertados ", "Aroeira", "Baixio do Minas", "Baixio dos Freires", "Barreiros", "Batingas", "Cachoeira", "Campestre", "Campo Grande de Gervásio", "Canteiro", "Lagoa de Dentro", "Lagoa de Sousa", "Lagoa dos Espinheiros", "Lagoa do Mandacaru", "Lagoa dos Gladinos", "Lagoinha", "Laginha", "Malhada Vermelha", "Malhadinha", "Porteirinha", "Riacho Fundo dos Flores"],
        serras: ["Baixa Funda", "Brejinho", "Laranjeira", "Olho D'Água", "Taquari"],
        distritos: ["Fazenda Nova", "Taquari"]
    },
    "CRAS 3": {
        ruas: ["Santo Antônio", "Sinésio Barreto", "Vereador Luiz Jorge", "Antônio Grangeiro", "Antônio Canuto de Sousa", "Walter Amaro Ribeiro", "Zeine Amaro", "Francisco Gondim Lóssio", "João Ferreira de Sousa", "José Nivaldo da Silva", "José Ribeiro da Cruz", "João Miguel Filho", "Jaime Correia de Lima", "José Miguel Filho", "João Pereira Aloés", "Romão Pequeno", "Luiza Álvaro Galvão", "João Teles de Castro", "Rufino Coelho", "José Sipriano Nascimento", "Loteamento", "Areias", "Maria Nivia Rocha", "Monsenhor Alcântara", "Napoleão Neves Sobrinho", "Severino Maurício", "Raimundo Elias", "Vereador Livino Masculino", "Afonso Manoel Galvão"],
        bairros: ["Bela Vista"], // ADICIONADO
        sitios: ["Agua Branca" ,"Algodões", "Alto do Brejão", "André", "Areias", "Bom Jesus", "Bom Sucesso", "Campo Grande", "Cana Brava", "Capoeira", "Cercado", "Cidade", "Cotovelo", "Correntinho", "Descida", "Descida dos Negros", "Engenho D'Água de baixo", "Engenho D'Água de Cima", "Gitirana", "Jurema", "Lagoa do Alto",  "Lameirão", "Mão Grossa", "Minas", "Montanhas", "Olho D'Água do Sobradinho", "Pintos", "Primavera", "Riacho da Areia", "Riacho da Cachoeira", "Riacho Fundo do Corrente", "Riacho Fundo dos Coelhos", "Santana", "São José", "Umburana"],
        serras: ["Cruzeiro", "Veríssimo"],
        distritos: ["Corrente", "Jardim Mirim"]
    }
};

function setFiltro(tipo, elemento) {
    filtroAtual = tipo;
    document.querySelectorAll('.btn-filtro').forEach(btn => btn.classList.remove('active'));
    elemento.classList.add('active');
    document.getElementById('campoBusca').value = "";
    document.getElementById('resultado').innerHTML = "";
    document.getElementById('campoBusca').focus();
}

function buscar() {
    const termo = document.getElementById('campoBusca').value.toLowerCase();
    const divResultado = document.getElementById('resultado');

    if (termo.length < 2) {
        divResultado.innerHTML = "";
        return;
    }

    let resultadosEncontrados = [];

    for (const [nomeCras, categorias] of Object.entries(baseCras)) {
        let categoriasParaPesquisar = (filtroAtual === 'todos') ? Object.keys(categorias) : [filtroAtual];

        for (const cat of categoriasParaPesquisar) {
            
            // MUDANÇA AQUI: Usamos FILTER para pegar todos os que contêm o termo
            const itensCras = categorias[cat].filter(item => item.toLowerCase().includes(termo));
            
            // Guardamos cada um encontrado na nossa lista de resultados
            itensCras.forEach(item => {
                resultadosEncontrados.push({
                    cras: nomeCras,
                    local: item,
                    categoria: cat.toUpperCase()
                });
            });
        }
    }

    // Chamamos a função para desenhar todos os resultados na tela
    exibirResultados(resultadosEncontrados);
}

// NOVA FUNÇÃO: Para desenhar a lista completa de resultados
function exibirResultados(lista) {
    const divResultado = document.getElementById('resultado');
    
    if (lista.length === 0) {
        divResultado.innerHTML = `<p class="erro">Nenhum registro encontrado.</p>`;
        return;
    }

    let htmlFinal = "";
    lista.forEach(res => {
        htmlFinal += `
            <div style="margin-bottom: 25px;">
                <div class="cras-badge">${res.cras}</div>
                <div class="info-local">
                    <strong>Localizado:</strong> ${res.local} <br>
                    <small>Categoria: ${res.categoria}</small>
                </div>
            </div>
        `;
    });

    divResultado.innerHTML = htmlFinal;
}