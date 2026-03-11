'use client'

function Objetos () {
    
    const numeros = [21,7,15,10,28,3,6]
    const nomes = ["Gi", "Matheus"]

    const usuario = {
        nome: "Giselle",
        dataNascimento: "21/02/1998",
        idade: "28",
        admin: true
    }
        
        const listaUsuarios = [
            {   id: 21,
                nome: "Fera",
                email: "quati.voador@patinete.br" },

            {   id: 10,
                nome: "Pandora",
                email: "labaleia@batatinha.uk"
            },

            {   id: 35,
                nome: "Sansão",
                email: "dog.sansão@shihtzu.com"
            },

        ]

            

    return ( 

            <di>

                <h1>Objetos em JavaScrip</h1>
                <p>Conhecendo o famoso JSON, a estrutura mais usada da programação</p>

                <p>Seja Bem-vindo: {usuario.nome} você nasceu em: {usuario.dataNascimento} e tem {usuario.idade} anos</p>
                <p> Top 5 melhores numeros: {numeros [1]}</p>
                <p> Top 3 bichos: {listaUsuarios [1].nome}</p>
            </di>



     );
}

export default Objetos ;