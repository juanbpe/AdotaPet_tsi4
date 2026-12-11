const API_URL = 'http://localhost:3000';

async function chamarAuth(rota, corpo) {
  let resposta;

  try {
    resposta = await fetch(`${API_URL}/usuarios/${rota}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(corpo),
    });
  } catch {
    throw new Error('Não foi possível conectar ao servidor de autenticação.');
  }

  const dados = await resposta.json().catch(() => ({}));

  console.log(dados)

  if (!resposta.ok || dados.num_erro !== 0) {
    throw new Error(dados.msg_erro || 'Erro ao comunicar com o servidor.');
  }

  return dados;
}

export async function entrar(email, senha) {
  const dados = await chamarAuth('signin', { email, senha });

  // { idusuario, nome, email, token }
  return dados.res;
}

export async function cadastrar(nome, email, senha) {
  return chamarAuth('signup', { nome, email, senha });
}

export async function validarToken(token) {
  if (!token) return false;

  try {
    const resposta = await fetch(`${API_URL}/usuarios/validar`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    return resposta.ok;
  } catch {
    return false;
  }
}