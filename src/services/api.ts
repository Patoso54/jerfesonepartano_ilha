import axios from 'axios';
import { ViaCEPResponse } from '../types/cep';

export const api = axios.create({
  baseURL: 'https://viacep.com.br/ws/',
});

export async function buscarEndereco(cep: string): Promise<ViaCEPResponse> {
  try {
    const { data } = await api.get<ViaCEPResponse>(`${cep}/json/`);
    if ((data as any).erro) {
      throw new Error('CEP não encontrado');
    }
    return data;
  } catch (error) {
    console.error('Erro ao buscar CEP:', error);
    throw error;
  }
}

