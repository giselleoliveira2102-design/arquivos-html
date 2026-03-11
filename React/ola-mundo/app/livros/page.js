'use client'
import { createClient } from '@supabase/supabase-js'
import { useState } from 'react'
const supabase = createClient('https://ujpnpriljxwtctxhofxj.supabase.co', 'sb_publishable_LF4LlBfgP9oaZdJYaLXgjA_0BcLN6yX')

function Livros() {

    const [livros, alteraLivros] = useState([])

    async function buscarLivros() {
        const { data, error } = await supabase
            .from('livros')
            .select()
            console.log (data)
            alteraLivros(data)
    }

       
            
    return (
        <div>
            <h1>Livros</h1>
            <p>Dados dos livros que vieram do banco</p>
            <hr />
            <button onClick={buscarLivros}>Carregar Livros</button>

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