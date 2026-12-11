import { buscarUsuarioLogado } from './storage';

const API_URL = 'http://localhost:3001';

function cabecalhos() {
  const token = buscarUsuarioLogado()?.token;

  return token ? { Authorization: `Bearer ${token}` } : {};
}

export async function buscarAnimais() {
  const resposta = await fetch(`${API_URL}/animais`, {
    headers: cabecalhos(),
  });

  if (!resposta.ok) {
    throw new Error('Erro ao buscar animais.');
  }

  return await resposta.json();
}

export async function buscarAnimalPorId(id) {
  const resposta = await fetch(`${API_URL}/animais/${id}`, {
    headers: cabecalhos(),
  });

  if (!resposta.ok) {
    throw new Error('Animal não encontrado.');
  }

  return await resposta.json();
}