'use client'

function Equipamentos() {

    const listaEquipamentos = [
        {
            nome: "Chave de fenda",
            valor: 8.50,
            descricao: "Serve para por em fendas"
        },
        {
            nome: "Serrote",
            valor: 29.90,
            descricao: "Para Serrar"
        },
        {
            nome: "Martelo",
            valor: 15.25,
            descricao: "Para Martelar"
        },
    ]


    return (
        <div>
            <h1>Listagem de equipamentos</h1>
            <hr />

            <ul>
                <li> <strong>Item:</strong> {listaEquipamentos[0].nome} R$ <strong> {listaEquipamentos[0].valor} </strong> ({listaEquipamentos[0].descricao})</li>
        </ul> 
        <ul>
            <li> <strong>Item:</strong> {listaEquipamentos[1].nome} R$ <strong> {listaEquipamentos[1].valor} </strong> ({listaEquipamentos[1].descricao})</li>
        </ul>
        <ul>
            <li> <strong>Item:</strong> {listaEquipamentos[2].nome} R$ <strong> {listaEquipamentos[2].valor} </strong> ({listaEquipamentos[2].descricao})</li>
        </ul>

        </div >


    );
}

export default Equipamentos;