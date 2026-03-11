'use client'
import { useState } from "react";

function Autenticacao() {
    
    const [autenticado, alteraAutenticado] = useState(false)

    const [email, alteraEmail] = useState("")
    const [senha, alteraSenha] = useState("")

    function autenticar(e) {
        e.preventDefault()

        const objeto = {
            email: email,
            senha: senha
        }

        console.log(objeto)

        // MANIPULAÇÃO DE STRING


        if (objeto.email.length < 3) {
            alert("email muito curto")
            return
        }

        if (objeto.email.length > 100) {
            alert("email muito longo")
            return
        }

        if (objeto.email.includes("@") == false || objeto.email.includes(".") == false) {
            alert("O email deve ter um @ e um ponto")
            return
        }


        if (objeto.senha.length < 6) {
            alert("Senha deve conter pelo menos 6 caracteres")
            return
        }

        if (objeto.email == "admin@admin.com" && objeto.senha == "123123") {
            alert("Logado com sucesso!")
            alteraAutenticado(true)
        } else {
            alert("Email ou senha inválidos...")
        }

    }


    return (

        <div>

            <h1>Login</h1>
            <hr />

            <form onSubmit={autenticar}>
                <p>Digite seu email:</p>
                <input onChange={e => alteraEmail(e.target.value)} />
                <p>Digite sua senha:</p>
                <input type="password" onChange={e => alteraSenha(e.target.value)} />

                <br />
                <button>Entrar</button>


            </form>

            <hr />

            {
                // OPERADOR TERNÁRIO
                autenticado == true ? // if
                    <div>
                        <h1>Painel Administrativo</h1>
                        <p>Você está logado lindamente</p>
                        <button onClick ={ ()=> alteraAutenticado (false)}>Sair</button>
                    </div>
                // else
                :  
                    <p>Você ainda não esta logado...</p>
                }


        </div>



    );
}
export default Autenticacao;