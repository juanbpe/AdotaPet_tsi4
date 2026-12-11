const AUTH_URL = process.env.AUTH_URL || 'http://localhost:3000/usuarios/validar';

async function autenticar(req, res, next) {
    if (req.method === 'OPTIONS') {
        return next();
    }

    const autorizacao = req.headers.authorization;

    if (!autorizacao || !autorizacao.startsWith('Bearer ')) {
        return res.status(401).json({ erro: 'Token não informado.' });
    }

    try {
        const resposta = await fetch(AUTH_URL, {
            headers: { Authorization: autorizacao }
        });

        if (!resposta.ok) {
            return res.status(401).json({ erro: 'Token inválido ou expirado.' });
        }

        const dados = await resposta.json();
        req.usuario = dados.res;

        next();
    } catch {
        res.status(503).json({ erro: 'Servidor de autenticação indisponível.' });
    }
}

module.exports = autenticar;