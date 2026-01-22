const express = require("express");
const { Pool } = require("pg");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "salao",
  password: "SUA_SENHA",
  port: 5432
});

// ✅ cadastrar cliente
app.post("/cliente", async (req, res) => {
  const { nome, email, telefone } = req.body;

  const result = await pool.query(
    "INSERT INTO cliente(nome, email, telefone) VALUES ($1,$2,$3) RETURNING id",
    [nome, email, telefone]
  );

  const idCliente = result.rows[0].id;
  res.json({ id: idCliente });
});


// ✅ agendar serviço
app.post("/agendamento", async (req, res) => {
  const { nome, email, telefone, servico_id, data, horario } = req.body;

  try {
    // 1️⃣ cadastrar cliente
    const clienteResult = await pool.query(
      "INSERT INTO cliente(nome, email, telefone) VALUES ($1,$2,$3) RETURNING id",
      [nome, email, telefone]
    );

    const clienteId = clienteResult.rows[0].id;

    // 2️⃣ criar agendamento
    await pool.query(
      "INSERT INTO agendamento(cliente_id, servico_id, data, horario) VALUES ($1,$2,$3,$4)",
      [clienteId, servico_id, data, horario]
    );

    res.send("✅ Agendamento realizado com sucesso!");
  } catch (erro) {
    console.error(erro);
    res.status(500).send("❌ Erro ao agendar");
  }
});


// ✅ agenda da profissional (por dia)
app.get("/agenda/:data", async (req, res) => {
  const data = req.params.data;

  const result = await pool.query(`
    SELECT a.id, c.nome AS cliente, s.nome AS servico, a.horario
    FROM agendamento a
    JOIN cliente c ON a.cliente_id = c.id
    JOIN servico s ON a.servico_id = s.id
    WHERE a.data = $1
    ORDER BY a.horario
  `, [data]);

  res.json(result.rows);
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
