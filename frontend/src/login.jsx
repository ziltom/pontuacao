import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import styles from "./Login.module.css";
function Login(){

    const [email, setEmail] = useState("");
    const [senha, setSenha] = useState("");

    const navigate = useNavigate();

    async function enviarLogin(event){
        event.preventDefault();

        if(!email || !senha){
            alert("Preencha email e senha");
            return;
        }

        try{

            const response = await fetch("http://localhost:3000/login",{
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({email, senha})
            });

            const result = await response.json();

            if(result.sucesso){

                navigate(`/pagOfc?userId=${result.usuario.id}`);

            }else{
                alert(result.message);
            }

        }catch(err){

            console.error(err);
            alert("Erro ao conectar com servidor");

        }
    }

     return (
    <div className={styles.container}>
      <h2 className={styles.title}>Login</h2>

      <form className={styles.form} onSubmit={enviarLogin}>
        <input
          className={styles.input}
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          className={styles.input}
          type="password"
          placeholder="Senha oficial"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
        />

        <button className={styles.button} type="submit">
          Entrar
        </button>
      </form>

      <p className={styles.text}>
        Não tem conta?{" "}
        <Link to="/cadastro" className={styles.link}>
          Cadastrar
        </Link>
      </p>
    </div>
  );


        
}

export default Login;
