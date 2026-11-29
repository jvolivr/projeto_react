async function requisitar(caminho = '', method = 'GET', dados) {
  const resposta = await fetch('/api/usuarios' + caminho, {
    method,
    headers: dados ? { 'Content-Type': 'application/json' } : undefined,
    body: dados ? JSON.stringify(dados) : undefined,
  });
  if (resposta.status === 204) return;
  const resultado = await resposta.json().catch(() => null);
  if (!resposta.ok || resultado === null) {
    throw new Error(resultado?.erro || 'Falha ao acessar a API. Confira se o monolito está em execução.');
  }
  return resultado;
}

// A interface precisa apenas dos campos públicos retornados pelo monolito.
function camposPublicos({ id, nome, email }) {
  return { id, nome, email };
}

export async function listarUsuarios() {
  return (await requisitar()).map(camposPublicos);
}
export async function buscarUsuario(id) {
  return camposPublicos(await requisitar('/' + encodeURIComponent(id)));
}
export const criarUsuario = dados => requisitar('', 'POST', dados);
export const atualizarUsuario = (id, dados) => requisitar('/' + encodeURIComponent(id), 'PUT', dados);
export const excluirUsuario = id => requisitar('/' + encodeURIComponent(id), 'DELETE');
