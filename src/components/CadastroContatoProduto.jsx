import { useEffect, useState } from 'react';
import { requisitar } from '../services/contatosProdutosApi.js';

export default function Cadastro({ titulo, singular, recurso, campos }) {
  const [lista, setLista] = useState(null);
  const [registro, selecionar] = useState(null);
  const [tela, mostrar] = useState('lista');
  const [busca, setBusca] = useState('');
  const [ocupado, setOcupado] = useState(true);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');
  const principal = campos[0].chave;

  useEffect(() => {
    let ativo = true;
    requisitar(recurso).then(dados => { if (ativo) setLista(dados); })
      .catch(e => { if (ativo) setErro(e.message); })
      .finally(() => { if (ativo) setOcupado(false); });
    return () => { ativo = false; };
  }, [recurso]);

  async function executar(acao) {
    setOcupado(true);
    setErro('');
    setAviso('');
    try { await acao(); }
    catch (e) { setErro(e.message); }
    finally { setOcupado(false); }
  }
  async function carregarLista() {
    setLista(null);
    setLista(await requisitar(recurso));
  }
  function abrir(id) {
    executar(async () => {
      selecionar(await requisitar(recurso, { id }));
      mostrar('detalhe');
    });
  }
  function salvar(evento) {
    evento.preventDefault();
    const dados = Object.fromEntries(new FormData(evento.currentTarget));
    for (const campo of campos) dados[campo.chave] = dados[campo.chave].trim();
    executar(async () => {
      await requisitar(recurso, { id: registro?.id, metodo: registro ? 'PUT' : 'POST', dados });
      mostrar('lista');
      setBusca('');
      setAviso('Cadastro salvo.');
      await carregarLista();
    });
  }
  function excluir() {
    executar(async () => {
      await requisitar(recurso, { id: registro.id, metodo: 'DELETE' });
      mostrar('lista');
      setAviso('Cadastro excluído.');
      await carregarLista();
    });
  }
  function mudarTela(destino) {
    setErro('');
    setAviso('');
    mostrar(destino);
  }
  const termo = busca.trim().toLocaleLowerCase('pt-BR');
  const visiveis = lista?.filter(item => campos.some(({ chave }) =>
    String(item[chave] ?? '').toLocaleLowerCase('pt-BR').includes(termo)));

  return <>
    <header><div className="marca"><span aria-hidden="true">M</span> Monolito</div></header>
    <main>
      <div className="cabecalho"><h1>{titulo}</h1>
        {tela === 'lista' && <button disabled={ocupado} onClick={() => { selecionar(null); mudarTela('form'); }}>+ Novo {singular}</button>}
      </div>
      {erro && <p className="erro" role="alert">{erro}</p>}
      {aviso && <p className="aviso" role="status">{aviso}</p>}
      {tela === 'lista' && <section className="painel">
        <div className="filtros">
          <label>Buscar {singular}<input type="search" value={busca} onChange={e => setBusca(e.target.value)} /></label>
          <button className="secundario" disabled={ocupado} onClick={() => executar(carregarLista)}>Atualizar lista</button>
        </div>
        {visiveis?.length ? <div className="rolagem"><table>
          <thead><tr>{campos.map(c => <th key={c.chave}>{c.rotulo}</th>)}<th>Ações</th></tr></thead>
          <tbody>{visiveis.map(item => <tr key={item.id}>
            {campos.map(c => <td key={c.chave}>{item[c.chave] || '—'}</td>)}
            <td><button className="link" disabled={ocupado} onClick={() => abrir(item.id)}>Ver detalhes</button></td>
          </tr>)}</tbody>
        </table></div> : <p className="vazio">{ocupado ? 'Carregando…' : !lista ? 'Lista indisponível.' : lista.length ? 'Nenhum resultado para a busca.' : 'Nenhum cadastro.'}</p>}
      </section>}
      {tela === 'form' && <form className="painel formulario" onSubmit={salvar}>
        <h2>{registro ? 'Editar' : 'Novo'} {singular}</h2>
        {campos.map(c => <label key={c.chave}>{c.rotulo}
          <input name={c.chave} type={c.tipo || 'text'} maxLength={c.limite} required={c.obrigatorio}
            pattern={c.obrigatorio ? '.*\\S.*' : undefined}
            defaultValue={registro ? registro[c.chave] ?? '' : c.inicial ?? ''} />
        </label>)}
        <div className="acoes"><button disabled={ocupado}>Salvar</button>
          <button type="button" className="secundario" disabled={ocupado} onClick={() => mudarTela(registro ? 'detalhe' : 'lista')}>Cancelar</button></div>
      </form>}
      {tela === 'detalhe' && <section className="painel ficha">
        <h2>{registro[principal]}</h2><dl><dt>ID</dt><dd>{registro.id}</dd></dl>
        {campos.slice(1).map(c => <dl key={c.chave}><dt>{c.rotulo}</dt><dd>{registro[c.chave] || '—'}</dd></dl>)}
        <div className="acoes"><button onClick={() => mudarTela('form')}>Editar</button>
          <button className="secundario" onClick={() => mudarTela('excluir')}>Excluir</button>
          <button className="link" onClick={() => mudarTela('lista')}>Voltar à lista</button></div>
      </section>}
      {tela === 'excluir' && <section className="painel ficha">
        <h2>Excluir {singular}?</h2><p>O cadastro de <strong>{registro[principal]}</strong> será removido permanentemente.</p>
        <div className="acoes"><button className="perigo" disabled={ocupado} onClick={excluir}>Confirmar exclusão</button>
          <button className="secundario" disabled={ocupado} onClick={() => mudarTela('detalhe')}>Cancelar</button></div>
      </section>}
    </main>
  </>;
}
