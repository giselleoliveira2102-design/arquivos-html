'use client'
import { useState } from "react";

function Estados() {

    // const nome = "Giselle"
    const [nome, alteraNome] = useState("")
    const [senha, alteraSenha] = useState("")
    const [email, alteraEmail] = useState("")

    function salvar (){
        alert ("O nome é: "+nome+" e a Senha é "+senha+" e o email é: "+email)
    }

    return (
        <div>
            <h1>Programação em React com Estados</h1>
            <p>Digite o seu nome:</p>
            <input onChange={e => alteraNome(e.target.value)} />

            <p>Digite sua senha:</p>
            <input type="password" onChange={e => alteraSenha(e.target.value)} />

            <p>Digite seu email:</p>
            <input onChange={e => alteraEmail(e.target.value)} />

            <button onClick= {salvar} >Salvar</button>

            <p>{senha}</p>

        </div>
    );
}

export default Estados;