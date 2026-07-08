import Fastify from "fastify";
import pg from "pg";
import dotenv from "dotenv";
import cors from "@fastify/cors";

dotenv.config();

const app = Fastify();

await app.register(cors);

const pool = new pg.Pool({
    host: process.env.DB_HOST,
    port: process.env.DB_PORT,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_DATABASE
});

// Página inicial
app.get("/", async () => {
    return { mensagem: "API funcionando" };
});

// Listar clientes
app.get("/clientes", async () => {
    const resultado = await pool.query("SELECT * FROM clientes");
    return resultado.rows;
});

// Cadastrar cliente
app.post("/clientes", async (request) => {

    const { nome, email, senha, endereco } = request.body;

    await pool.query(
        "INSERT INTO clientes (nome,email,senha,endereco) VALUES ($1,$2,$3,$4)",
        [nome, email, senha, endereco]
    );

    return { mensagem: "Cliente cadastrado!" };
});

await app.listen({
    port: 3000
});

console.log("Servidor rodando!");