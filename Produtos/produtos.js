const express = require('express');

const app = express();
const port = 3001;

// rota principal
app.get('/', (req, res) => {
    res.send('Servidor de Produtos funcionando!');
});

// rota secundária
app.get('/hello', (req, res) => {
    res.json({ message: 'Olá, você está na página de produtos' });
});

// 404
app.use((req, res) => {
    res.status(404).json({ message: 'Rota não encontrada' });
});

app.listen(port, () => {
    console.log(`Produtos rodando em http://localhost:${port}`);
});