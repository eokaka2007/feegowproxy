const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/proxy', async (req, res) => {
  try {
    const { report, DATA_INICIO, DATA_FIM } = req.body;

    const response = await axios.post(
      process.env.FEEGOW_API,
      {
        report,
        DATA_INICIO,
        DATA_FIM
      },
      {
        headers: {
          'Content-Type': 'application/json',
          'x-access-token': process.env.ACCESS_TOKEN
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error('Erro ao fazer proxy:', error.message);
    res.status(500).json({ error: 'Erro ao acessar a API Feegow' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Proxy rodando em http://localhost:${PORT}`);
});