const express = require('express');
const axios = require('axios');

const app = express();
const PORT = 3000;

app.use(express.json());

app.get('/cep/:numeroCep', async (req, res) => {
    const { numeroCep } = req.params;

    const cepLimpo = numeroCep.replace(/\D/g, '');

    if (cepLimpo.length !== 8) {
        return res.status(400).json({ erro: 'CEP inválido. Deve conter 8 dígitos.' });
    }

    try {
        const response = await axios.get(`https://viacep.com.br/ws/${cepLimpo}/json/`);

        if (response.data.erro) {
            return res.status(404).json({ erro: 'CEP não encontrado.' });
        }

        return res.json(response.data);

    } catch (error) {
        return res.status(500).json({ erro: 'Erro ao buscar o CEP. Tente novamente mais tarde.' });
    }
});

// Inicia o servidor na porta 3000
app.listen(PORT, () => {
    console.log(`API rodando com sucesso em http://localhost:${PORT}`);
});