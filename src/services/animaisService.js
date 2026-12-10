
const API_URL = 'http://localhost:3001';

export async function buscarAnimais() {
  const resposta = await fetch(`${API_URL}/animais`);

  if (!resposta.ok) {
    throw new Error('Erro ao buscar animais.');
  }

  return await resposta.json();
}

export async function buscarAnimalPorId(id) {
  const resposta = await fetch(`${API_URL}/animais/${id}`);

  if (!resposta.ok) {
    throw new Error('Animal não encontrado.');
  }

  return await resposta.json();
}
