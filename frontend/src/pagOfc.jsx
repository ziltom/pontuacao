import { useState, useEffect } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import styles from "./pagOfc.module.css";


function PagOfc(){

    const [nome, setNome] = useState("");
    const [pontos, setPontos] = useState("");
    const [link, setLink] = useState("");

    const [searchParams] = useSearchParams();
    const navigate = useNavigate();

    const userId = searchParams.get("userId");

    useEffect(()=>{

        if(!userId){
            alert("Usuário não identificado!");
            navigate("/login");
            return;
        }

        async function carregarUsuario(){

            try{

                const response = await fetch(`http://localhost:3000/usuarios/${userId}`);

                if(!response.ok){
                    throw new Error("Erro ao buscar usuário");
                }

                const usuario = await response.json();

                setNome(usuario.nome);
                setPontos(usuario.pontos);
                setLink(usuario.link);

            }catch(err){

                console.error(err);
                alert("Não foi possível carregar os dados do usuário");

            }

        }

        carregarUsuario();

    }, [userId, navigate]);


    async function copiarLink(){

        try{

            await navigator.clipboard.writeText(link);
            alert("Link copiado com sucesso!");

        }catch(err){

            console.error(err);
            alert("Falha ao copiar o link");

        }

    }

    function logout(){
        navigate("/login");
    }

    return (
  <div className={styles.container}>
    <div className={styles.card}>
      <h1 className={styles.title}>Bem-vindo, {nome}!</h1>

      <p className={styles.text}>Seus pontos: {pontos}</p>

      <p className={styles.text}>Seu link de indicação:</p>

      <input
        className={styles.input}
        type="text"
        value={link}
        readOnly
      />

      <div className={styles.buttonGroup}>
        <button className={styles.button} onClick={copiarLink}>
          Copiar link
        </button>

        <button
          className={`${styles.button} ${styles.logoutButton}`}
          onClick={logout}
        >
          Sair
        </button>
      </div>
    </div>
  </div>
);

}

export default PagOfc;
