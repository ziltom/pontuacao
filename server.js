const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");

const app = express();
app.use(express.json());
app.use(cors());


const dbConfig = {
    host: "localhost",
    user: "", // digiteUser
    password: "",//digitePassword
    database: "" //digiteDatabase
};


const pool = mysql.createPool(dbConfig);


(async () => {
    try {
        const conn = await pool.getConnection();
        console.log("✅ Conectado ao MySQL");
        conn.release();
    } catch (err) {
        console.error("❌ Erro ao conectar:", err);
    }
})();


app.post("/usuarios", async (req, res) => {
    const { nome, email, senha, indicaEmail } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ message: "Preencha todos os campos" });
    }

    try {
    
        let indicaId = null;
        if (indicaEmail) {
            const [rows] = await pool.execute(
                `SELECT id FROM Usuarios WHERE email = ?`,
                [indicaEmail]
            );
            if (rows.length > 0) indicaId = rows[0].id;
        }

        const link = `http://localhost:5173/cadastro?indica=${encodeURIComponent(email)}`;


        await pool.execute(
            `INSERT INTO Usuarios (nome, email, senha, pontos, link, indica_id)
             VALUES (?, ?, ?, 0, ?, ?)`,
            [nome, email, senha, link, indicaId]
        );

        if (indicaId) {
            await pool.execute(
                `UPDATE Usuarios SET pontos = pontos + 1 WHERE id = ?`,
                [indicaId]
            );
        }

        res.json({ sucesso: true, message: "Usuário cadastrado!" });

    } catch (err) {
        console.error(err);

        if (err.code === "ER_DUP_ENTRY") {
            return res.status(400).json({ message: "Email já cadastrado" });
        }

        res.status(500).json({ message: "Erro ao cadastrar usuário" });
    }
});


app.post("/login", async (req, res) => {
    const { email, senha } = req.body;

    if (!email || !senha) {
        return res.status(400).json({ message: "Preencha email e senha" });
    }

    try {
        const [rows] = await pool.execute(
            `SELECT * FROM Usuarios WHERE email = ?`,
            [email]
        );

        if (rows.length === 0) {
            return res.status(404).json({ message: "Usuário não encontrado" });
        }

        const user = rows[0];

        if (user.senha !== senha) {
            return res.status(401).json({ message: "Senha incorreta" });
        }

        delete user.senha; 

        res.json({ sucesso: true, usuario: user });

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro no login" });
    }
});


app.get("/usuarios", async (req, res) => {
    try {
        const [rows] = await pool.execute(
            `SELECT id, nome, email, pontos, link, indica_id FROM Usuarios`
        );
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Erro ao buscar usuários" });
    }
});


app.get("/usuarios/:id", async (req, res) => {
    const id = req.params.id

    try {
        const [rows] = await pool.execute(
            "SELECT id, nome, email, pontos, link, indica_id FROM Usuarios WHERE id = ?",
            [id]
        )

        if (rows.length === 0) {
            return res.status(404).json({ message: "Usuário não encontrado" })
        }

        const usuario = rows[0]
        res.json(usuario)
    } catch (err) {
        console.error(err)
        res.status(500).json({ message: "Erro ao buscar usuário" })
    }
})



app.listen(3000, () => {
    console.log("🚀 Servidor rodando em http://localhost:3000");
});
