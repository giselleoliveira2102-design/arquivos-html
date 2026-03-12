'use client'
import { use, useActionState, useEffect, useState } from 'react'
import { createClient } from '@supabase/supabase-js'
const supabase = createClient('https://ujpnpriljxwtctxhofxj.supabase.co', 'sb_publishable_LF4LlBfgP9oaZdJYaLXgjA_0BcLN6yX')

function Livros() {

    const [nome, alteraNome] = useState("")
    const [editora, alteraEditora] = useState("")
    const [descricao, alteraDescricao] = useState("")
    const [valor, alteraValor] = useState()

    const [livros, alteraLivros] = useState([])

    async function buscar() {

        const { data, error } = await supabase
            .from('livros')
            .select()
        console.log(data)
        alteraLivros(data)
    }

    async function salvar() {

        const objeto = {
            nome: nome,
            editora: editora,
            descricao: descricao,
            valor: valor.replaceAll(",", ".")
        }

        const { error } = await supabase
            .from('livros')
            .insert(objeto)

        console.log(error)

        if (error == null) {
            alert("Livro cadastrado com sucesso!")
            alteraNome("")
            alteraEditora("")
            alteraDescricao("")
            alteraValor("")
            // location.reload()
        } else {
            alert("Dados inválidos, verifique os campos e tente novamente...")
        }
    }

    //useEffect é chamado apenas ao iniciar a pagina, uma vez
    useEffect ( ()=> {} )

    return (
        <div>
            <h1>Livros</h1>
            <p>Dados dos livros que vieram do banco</p>
            <hr />

            <p>Digite o nome do livro:</p>
            <input value={nome} onChange={e => alteraNome(e.target.value)} />
            <br />
            <p>Digite o nome da editora:</p>
            <input value={editora} onChange={e => alteraEditora(e.target.value)} />
            <br />
            <p>Digite a descrição:</p>
            <input value={descricao} onChange={e => alteraDescricao(e.target.value)} />
            <br />
            <p>Digite o preço do livro:</p>
            R$ <input value={valor} type='number' onChange={e => alteraValor(e.target.value)} />
            <br />
            <button onClick={salvar}>Salvar livro</button>

            <hr />


            <ul>
                {
                    livros.map(
                        item => <li>Título: {item.nome} pela editora: {item.editora} por R$ {item.valor}</li>
                    )
                }
            </ul>

        </div>
    );
}

export default Livros;