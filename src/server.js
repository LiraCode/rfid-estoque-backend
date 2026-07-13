require('dotenv').config();
const express = require('express');
const cors = require('cors');

const produtoRoutes = require('./routes/produto.routes');
const tagRoutes = require('./routes/tag.routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/produtos', produtoRoutes);
app.use('/tags', tagRoutes);

app.get('/', (req, res) => {
  res.json({ status: 'ok', service: 'rfid-estoque-backend' });
});

// handler simples de erros não tratados
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Erro interno', detalhe: err.message });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
