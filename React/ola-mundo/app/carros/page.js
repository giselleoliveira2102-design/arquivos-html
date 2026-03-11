'use client'
import { useState } from "react";

function Carros() {

  const [exibeListagem, alteraExibeListagem] = useState(true)

  const [nome, alteraNome] = useState("")
  const [marca, alteraMarca] = useState("")
  const [valor, alteraValor] = useState()

  const [listaCarros, alteraListaCarros] = useState([
    {
      nome: "Onix LT 1.0",
      marca: "Chevrolet",
      cor: "Prata",
      valor: 58900
    },
    {
      nome: "HB20 1.0 Sense",
      marca: "Hyundai",
      cor: "Branco",
      valor: 57900
    },
    {
      nome: "Argo 1.3 Drive",
      marca: "Fiat",
      cor: "Vermelho",
      valor: 61900
    },
    {
      nome: "Ka 1.5 SE",
      marca: "Ford",
      cor: "Preto",
      valor: 54900
    },
    {
      nome: "Gol 1.6 MSI",
      marca: "Volkswagen",
      cor: "Cinza",
      valor: 59900
    },
    {
      nome: "Sandero 1.6",
      marca: "Renault",
      cor: "Azul",
      valor: 52900
    },
    {
      nome: "Etios 1.5 XS",
      marca: "Toyota",
      cor: "Branco",
      valor: 56900
    },
    {
      nome: "208 1.6 Griffe",
      marca: "Peugeot",
      cor: "Prata",
      valor: 63900
    },
    {
      nome: "Civic 2.0 EX",
      marca: "Honda",
      cor: "Preto",
      valor: 78900
    },
    {
      nome: "Corolla 1.8 GLi",
      marca: "Toyota",
      cor: "Cinza",
      valor: 82900
    }
  ]
  )

  function salvar(e) {
    e.preventDefault()

    const objeto = {
      nome: nome,
      marca: marca,
      cor: "Preto",
      valor: valor
    };

    //listaCarros.push(objeto)
    alteraListaCarros(listaCarros.concat(objeto))


  }

  return (

    <div>
      <h1>Lista de Carros</h1>
      <hr />

      <button onClick={ ()=> alteraExibeListagem (true)} class = "btn btn-primary mx-4">Lista</button>
      <button onClick={ ()=> alteraExibeListagem (false)} class = "btn btn-sucess">Cadastar</button>


      {
        exibeListagem == true ?
          <table class="table">
            <thead>
              <tr>
                <th scope="col">Nome</th>
                <th scope="col">Marca</th>
                <th scope="col">Cor</th>
                <th scope="col">Valor</th>
              </tr>
            </thead>
            <tbody>
              {
                listaCarros.map(
                  item => <tr>
                    <th scope="row">{item.nome}</th>
                    <td>{item.marca}</td>
                    <td>{item.cor}</td>
                    <td>R${item.valor}</td>
                  </tr>
                )
              }
            </tbody>
          </table>
          :
          <form onSubmit={salvar}>

            <p>Digite o nome do carro:</p>
            <input onChange={e => alteraNome(e.target.value)} />
            <p>Digite a marca:</p>
            <input onChange={e => alteraMarca(e.target.value)} />
            <p>Digite o valor:</p>
            <input onChange={e => alteraValor(e.target.value)} />

            <br />
            <button>Salvar</button>
          </form>
      }
    </div>
  );
}

export default Carros;