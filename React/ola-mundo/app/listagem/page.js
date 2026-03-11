'use client'
import "./Listagem.css"

function Listagem() {

    const listasAves = [
        {
            nome: "Arara Azul",
            cor: "Azul e amarelo",
            especie: "Anodorhynchus hyacinthinus",
            habitat: "Florestas tropicais e Pantanal",
            alimentacao: "Frutas, sementes e castanhas"
        },
        {
            nome: "Tucano",
            cor: "Preto com bico laranja",
            especie: "Ramphastos toco",
            habitat: "Florestas tropicais",
            alimentacao: "Frutas, insetos e pequenos animais"
        },
        {
            nome: "Bem-te-vi",
            cor: "Amarelo, branco e marrom",
            especie: "Pitangus sulphuratus",
            habitat: "Áreas urbanas e campos abertos",
            alimentacao: "Insetos e frutas"
        },
        {
            nome: "João-de-barro",
            cor: "Marrom",
            especie: "Furnarius rufus",
            habitat: "Campos e áreas rurais",
            alimentacao: "Insetos"
        },
        {
            nome: "Sabiá-laranjeira",
            cor: "Marrom e laranja",
            especie: "Turdus rufiventris",
            habitat: "Jardins, parques e florestas",
            alimentacao: "Frutas e insetos"
        },
        {
            nome: "Coruja-buraqueira",
            cor: "Marrom com pintas brancas",
            especie: "Athene cunicularia",
            habitat: "Campos e áreas abertas",
            alimentacao: "Insetos e pequenos roedores"
        },
        {
            nome: "Flamingo",
            cor: "Rosa",
            especie: "Phoenicopterus ruber",
            habitat: "Lagoas e áreas costeiras",
            alimentacao: "Algas e pequenos crustáceos"
        },
        {
            nome: "Pinguim",
            cor: "Preto e branco",
            especie: "Spheniscus magellanicus",
            habitat: "Regiões costeiras frias",
            alimentacao: "Peixes e lulas"
        },
        {
            nome: "Águia-real",
            cor: "Marrom escuro",
            especie: "Aquila chrysaetos",
            habitat: "Montanhas e áreas abertas",
            alimentacao: "Pequenos mamíferos"
        },
        {
            nome: "Canário",
            cor: "Amarelo",
            especie: "Serinus canaria",
            habitat: "Áreas arborizadas e doméstico",
            alimentacao: "Sementes"
        },
        {
            nome: "Garça-branca",
            cor: "Branca",
            especie: "Ardea alba",
            habitat: "Lagos, rios e áreas alagadas",
            alimentacao: "Peixes e pequenos anfíbios"
        },
        {
            nome: "Maritaca",
            cor: "Verde",
            especie: "Psittacara leucophthalmus",
            habitat: "Matas e áreas urbanas",
            alimentacao: "Frutas e sementes"
        },
        {
            nome: "Papagaio-verdadeiro",
            cor: "Verde com testa azul",
            especie: "Amazona aestiva",
            habitat: "Florestas e cerrado",
            alimentacao: "Frutas e sementes"
        },
        {
            nome: "Beija-flor",
            cor: "Verde metálico",
            especie: "Chlorostilbon lucidus",
            habitat: "Jardins e florestas",
            alimentacao: "Néctar e pequenos insetos"
        },
        {
            nome: "Gavião-carijó",
            cor: "Cinza e branco",
            especie: "Rupornis magnirostris",
            habitat: "Áreas abertas e urbanas",
            alimentacao: "Pequenos animais e insetos"
        },
        {
            nome: "Urubu",
            cor: "Preto",
            especie: "Coragyps atratus",
            habitat: "Áreas abertas e urbanas",
            alimentacao: "Carniça"
        },
        {
            nome: "Albatroz",
            cor: "Branco e preto",
            especie: "Diomedea exulans",
            habitat: "Oceanos",
            alimentacao: "Peixes e lulas"
        },
        {
            nome: "Andorinha",
            cor: "Azul escuro e branco",
            especie: "Hirundo rustica",
            habitat: "Áreas urbanas e rurais",
            alimentacao: "Insetos"
        },
        {
            nome: "Gaivota",
            cor: "Branco e cinza",
            especie: "Larus dominicanus",
            habitat: "Litoral e lagoas",
            alimentacao: "Peixes e restos alimentares"
        },
        {
            nome: "Pato-selvagem",
            cor: "Marrom e verde",
            especie: "Anas platyrhynchos",
            habitat: "Lagos e rios",
            alimentacao: "Plantas aquáticas e insetos"
        },
        {
            nome: "Cisne",
            cor: "Branco",
            especie: "Cygnus olor",
            habitat: "Lagos e lagoas",
            alimentacao: "Plantas aquáticas"
        },
        {
            nome: "Periquito",
            cor: "Verde",
            especie: "Brotogeris chiriri",
            habitat: "Áreas urbanas e matas",
            alimentacao: "Frutas e sementes"
        },
        {
            nome: "Falcão-peregrino",
            cor: "Cinza e branco",
            especie: "Falco peregrinus",
            habitat: "Montanhas e cidades",
            alimentacao: "Outras aves"
        },
        {
            nome: "Cardeal",
            cor: "Vermelho",
            especie: "Paroaria coronata",
            habitat: "Matas e jardins",
            alimentacao: "Sementes e insetos"
        },
        {
            nome: "Pica-pau",
            cor: "Preto, branco e vermelho",
            especie: "Colaptes campestris",
            habitat: "Florestas e campos",
            alimentacao: "Insetos"
        },
        {
            nome: "Rouxinol",
            cor: "Marrom",
            especie: "Luscinia megarhynchos",
            habitat: "Bosques e jardins",
            alimentacao: "Insetos"
        },
        {
            nome: "Pardal",
            cor: "Marrom e cinza",
            especie: "Passer domesticus",
            habitat: "Áreas urbanas",
            alimentacao: "Grãos e insetos"
        },
        {
            nome: "Ema",
            cor: "Cinza",
            especie: "Rhea americana",
            habitat: "Campos e cerrado",
            alimentacao: "Plantas e insetos"
        },
        {
            nome: "Avestruz",
            cor: "Preto e branco",
            especie: "Struthio camelus",
            habitat: "Savanas",
            alimentacao: "Plantas e sementes"
        },
        {
            nome: "Mutum",
            cor: "Preto",
            especie: "Crax fasciolata",
            habitat: "Florestas",
            alimentacao: "Frutas"
        },
        {
            nome: "Saracura",
            cor: "Cinza escuro",
            especie: "Aramides cajaneus",
            habitat: "Áreas alagadas",
            alimentacao: "Insetos e pequenos animais"
        },
        {
            nome: "Tico-tico",
            cor: "Marrom e branco",
            especie: "Zonotrichia capensis",
            habitat: "Campos e jardins",
            alimentacao: "Sementes"
        },
        {
            nome: "Saíra-azul",
            cor: "Azul vibrante",
            especie: "Dacnis cayana",
            habitat: "Florestas tropicais",
            alimentacao: "Frutas e insetos"
        },
        {
            nome: "Anu-preto",
            cor: "Preto",
            especie: "Crotophaga ani",
            habitat: "Campos e áreas abertas",
            alimentacao: "Insetos"
        },
        {
            nome: "Curicaca",
            cor: "Cinza e marrom",
            especie: "Theristicus caudatus",
            habitat: "Campos e áreas alagadas",
            alimentacao: "Insetos e pequenos animais"
        },
        {
            nome: "Colhereiro",
            cor: "Rosa",
            especie: "Platalea ajaja",
            habitat: "Manguezais e lagoas",
            alimentacao: "Peixes e crustáceos"
        },
        {
            nome: "Bigua",
            cor: "Preto",
            especie: "Phalacrocorax brasilianus",
            habitat: "Rios e lagoas",
            alimentacao: "Peixes"
        },
        {
            nome: "Corvo",
            cor: "Preto",
            especie: "Corvus corax",
            habitat: "Diversos ambientes",
            alimentacao: "Onívoro"
        },
        {
            nome: "Calopsita",
            cor: "Cinza com face amarela",
            especie: "Nymphicus hollandicus",
            habitat: "Áreas semiáridas",
            alimentacao: "Sementes"
        },
        {
            nome: "Ararajuba",
            cor: "Amarela",
            especie: "Guaruba guarouba",
            habitat: "Florestas amazônicas",
            alimentacao: "Frutas e sementes"
        }
    ];


    return (
        <di>
            <h1>Listagem de aves bonitas</h1>
            <hr />

            {
                listasAves.map(
                    item => <p> {item.nome} da especie {item.especie} vive em {item.habitat} e se alimenta de {item.alimentacao} </p>
                )
            }


        </di>

    );
}

export default Listagem;