import { useState } from "react"
import { useNavigate, Link } from "react-router-dom"
import "./Cadastro.css"

function CadastroOfc() {

    const navigate = useNavigate()

    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [senha, setSenha] = useState("")
    const [senhaConfirmar, setSenhaConfirmar] = useState("")

    function validarSenha(senha){
        return senha.length >= 8 && /[A-Z]/.test(senha) && /[a-z]/.test(senha) && /[0-9]/.test(senha)
    }

    async function handleSubmit(event){
        event.preventDefault()

        if(!validarSenha(senha)){
            return alert("Senha deve ter 8+ caracteres, letras maiúsculas e números")
        }

        if(senha !== senhaConfirmar){
            return alert("Senhas não coincidem")
        }

        const urlParams = new URLSearchParams(window.location.search)
        const indicaEmail = urlParams.get("indica") || null

        const response = await fetch("http://localhost:3000/usuarios",{
            method:"POST",
            headers:{
                "Content-Type":"application/json"
            },
            body: JSON.stringify({
                nome,
                email,
                senha,
                indicaEmail
            })
        })

        const result = await response.json()

        if(result.sucesso){
            alert("Cadastro efetuado!")
            navigate("/login")
        }else{
            alert(result.message)
        }
    }

    return(
        <div className="container">

            

            <form className="formulario" onSubmit={handleSubmit}>
                <h2 className="titulo">Cadastro</h2>

                <input
                    className="input"
                    type="text"
                    placeholder="Nome"
                    value={nome}
                    onChange={(e)=>setNome(e.target.value)}
                    required
                />

                <input
                    className="input"
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    required
                />

                <input
                    className="input"
                    type="password"
                    placeholder="Senha"
                    value={senha}
                    onChange={(e)=>setSenha(e.target.value)}
                    required
                />

                <input
                    className="input"
                    type="password"
                    placeholder="Confirmar Senha"
                    value={senhaConfirmar}
                    onChange={(e)=>setSenhaConfirmar(e.target.value)}
                    required
                />

                <button className="botao" type="submit">
                    Cadastrar
                </button>

                <p> Já tem conta? <Link to="/login" class="login"> Login </Link></p>

            </form>

        </div>
    )
}

export default CadastroOfc
