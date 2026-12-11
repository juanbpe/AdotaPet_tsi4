const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');
const { randomUUID } = require('crypto');
const autenticar = require('./auth');

const app = express();
const PORT = 3001;
const arquivo = path.join(__dirname, 'data', 'animais.json');

app.use(cors());
app.use(express.json());

function ler() {
    const conteudo = fs.readFileSync(arquivo, 'utf8')
        .replace(/^\uFEFF/, '');

    return JSON.parse(conteudo);
}

function salvar(animais) {
    fs.writeFileSync(arquivo, JSON.stringify(animais, null, 2));
}

app.get('/health', (req, res) => {
    res.json({ mensagem: 'Serviço de animais funcionando!' });
});

// todas as rotas /animais exigem token válido, menos o /health)
app.use('/animais', autenticar);

app.get('/animais', (req, res) => {
    try {
        res.json(ler());
    } catch {
        res.status(500).json({ erro: 'Erro ao listar animais.' });
    }
});

app.get('/animais/:id', (req, res) => {
    const animal = ler().find(a => String(a.id) === req.params.id);

    if (!animal) {
        return res.status(404).json({ erro: 'Animal não encontrado.' });
    }

    res.json(animal);
});

app.post('/animais', (req, res) => {
    const { nome, especie } = req.body;

    if (!nome || !especie) {
        return res.status(400).json({
            erro: 'Nome e espécie são obrigatórios.'
        });
    }

    const animais = ler();
    const novo = { id: randomUUID(), ...req.body };

    animais.push(novo);
    salvar(animais);

    res.status(201).json(novo);
});

app.put('/animais/:id', (req, res) => {
    const animais = ler();
    const indice = animais.findIndex(
        a => String(a.id) === req.params.id
    );

    if (indice === -1) {
        return res.status(404).json({ erro: 'Animal não encontrado.' });
    }

    animais[indice] = {
        ...animais[indice],
        ...req.body,
        id: animais[indice].id
    };

    salvar(animais);
    res.json(animais[indice]);
});

app.delete('/animais/:id', (req, res) => {
    const animais = ler();
    const filtrados = animais.filter(
        a => String(a.id) !== req.params.id
    );

    if (filtrados.length === animais.length) {
        return res.status(404).json({ erro: 'Animal não encontrado.' });
    }

    salvar(filtrados);
    res.json({ mensagem: 'Animal excluído com sucesso.' });
});

app.listen(PORT, () => {
    console.log(`Serviço de animais rodando na porta ${PORT}`);
});