export async function requisitar(recurso, { id, metodo = 'GET', dados } = {}) {
  const caminho = '/api/' + recurso + (id == null ? '' : '/' + encodeURIComponent(id));
  const resposta = await fetch(caminho, {
    method: metodo,
    headers: dados ? { 'Content-Type': 'application/json' } : undefined,
    body: dados ? JSON.stringify(dados) : undefined,
  });
  if (resposta.status === 204) return;
  const resultado = await resposta.json().catch(() => null);
  if (!resposta.ok || resultado === null) {
    throw new Error(resultado?.erro || 'Falha ao consultar o monolito. Confira a conexão com a API.');
  }
  return resultado;
}
