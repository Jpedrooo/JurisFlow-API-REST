const BASE_URL = '/api';

export const processosApi = {
  list: async (page = 1) => {
    const res = await fetch(`${BASE_URL}/users?current_page=${page}`);
    if (!res.ok) throw new Error('Erro ao buscar processos');
    return res.json();
  },

  get: async (id) => {
    const res = await fetch(`${BASE_URL}/users/${id}`);
    if (!res.ok) throw new Error('Processo não encontrado');
    return res.json();
  },

  create: async (data) => {
    const res = await fetch(`${BASE_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw { status: res.status, data: json };
    return json;
  },

  update: async (id, data) => {
    const res = await fetch(`${BASE_URL}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw { status: res.status, data: json };
    return json;
  },

  delete: async (id) => {
    const res = await fetch(`${BASE_URL}/users/${id}`, {
      method: 'DELETE',
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) throw new Error('Erro ao remover processo');
    return true;
  },
};

export const andamentosApi = {
  list: async (processoId) => {
    const res = await fetch(`${BASE_URL}/users/${processoId}/andamentos`, {
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) throw new Error('Erro ao buscar andamentos');
    return res.json();
  },

  create: async (processoId, data) => {
    const res = await fetch(`${BASE_URL}/users/${processoId}/andamentos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw { status: res.status, data: json };
    return json;
  },

  update: async (processoId, andamentoId, data) => {
    const res = await fetch(`${BASE_URL}/users/${processoId}/andamentos/${andamentoId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw { status: res.status, data: json };
    return json;
  },

  delete: async (processoId, andamentoId) => {
    const res = await fetch(`${BASE_URL}/users/${processoId}/andamentos/${andamentoId}`, {
      method: 'DELETE',
      headers: { 'Accept': 'application/json' },
    });
    if (!res.ok) throw new Error('Erro ao remover andamento');
    return true;
  },
};
