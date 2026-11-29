import { useEffect, useState } from 'react';
import FormularioUsuario from './components/FormularioUsuario.jsx';
import { listarUsuarios, buscarUsuario, criarUsuario, atualizarUsuario, excluirUsuario } from './services/usuariosApi.js';

export default function App() {
  const [usuarios, setUsuarios] = useState(null);
  const [tela, setTela] = useState('lista');
  const [selecionado, selecionar] = useState(null);
  const [ocupado, setOcupado] = useState(true);
  const [erro, setErro] = useState('');
  const [aviso, setAviso] = useState('');
  const [busca, setBusca] = useState('');

  useEffect(() => {
    let ativo = true;
    listarUsuarios().then(lista => { if (ativo) setUsuarios(lista); })
      .catch(e => { if (ativo) setErro(e.message); })
      .finally(() => { if (ativo) setOcupado(false); });
    return () => { ativo = false; };
  }, []);

  async function executar(acao) {
    setOcupado(true);
    setErro('');
    setAviso('');
    try { await acao(); } catch (e) { setErro(e.message); }
    finally { setOcupado(false); }
  }
  function voltar() {
    setTela('lista');
    selecionar(null);
    setErro('');
  }
  async function recarregar() {
    setUsuarios(null);
    setUsuarios(await listarUsuarios());
  }
  function abrir(id) {
    executar(async () => {
      selecionar(await buscarUsuario(id));
      setTela('detalhe');
    });
  }
  function salvar(dados) {
    executar(async () => {
      if (selecionado) await atualizarUsuario(selecionado.id, dados);
      else await criarUsuario(dados);
      voltar();
      setBusca('');
      setAviso('Usuário salvo.');
      await recarregar();
    });
  }
  function excluir() {
    executar(async () => {
      await excluirUsuario(selecionado.id);
      voltar();
      setAviso('Usuário excluído.');
      await recarregar();
    });
  }

  const termo = busca.trim().toLocaleLowerCase('pt-BR');
  const filtrados = usuarios?.filter(u => [u.nome, u.email].some(valor => valor.toLocaleLowerCase('pt-BR').includes(termo)));
  return <>
    <header><div className="marca"><span aria-hidden="true">M</span> Monolito</div></header>
    <main>
      <div className="cabecalho"><h1>Usuários</h1>
        {tela === 'lista' && <button disabled={ocupado} onClick={() => { selecionar(null); setErro(''); setAviso(''); setTela('form'); }}>+ Novo usuário</button>}
      </div>
      {erro && <p className="erro" role="alert">{erro}</p>}
      {aviso && <p className="aviso" role="status">{aviso}</p>}
      {tela === 'lista' && <section className="painel">
        <div className="filtros"><label>Buscar usuário<input type="search" placeholder="Nome ou e-mail" value={busca} onChange={e => setBusca(e.target.value)} /></label>
          <button className="secundario" disabled={ocupado} onClick={() => executar(recarregar)}>Atualizar lista</button></div>
        {filtrados?.length > 0 ? <div className="rolagem"><table>
          <thead><tr><th>Nome</th><th>E-mail</th><th><span className="sr">Ação</span></th></tr></thead>
          <tbody>{filtrados.map(u => <tr key={u.id}><td>{u.nome}</td><td>{u.email}</td><td><button className="link" disabled={ocupado} aria-label={'Ver ' + u.nome} onClick={() => abrir(u.id)}>Ver detalhes</button></td></tr>)}</tbody>
        </table></div> : <p className="vazio">{ocupado ? 'Carregando…' : usuarios === null ? 'Lista indisponível.' : usuarios.length ? 'Nenhum resultado para esta busca.' : 'Nenhum usuário cadastrado.'}</p>}
      </section>}
      {tela === 'form' && <FormularioUsuario usuario={selecionado} ocupado={ocupado} salvar={salvar} cancelar={voltar} />}
      {(tela === 'detalhe' || tela === 'excluir') && <section className="painel ficha">
        <h2>{tela === 'excluir' ? 'Excluir usuário?' : selecionado.nome}</h2>
        {tela === 'excluir' ? <p>O cadastro de <strong>{selecionado.nome}</strong> será removido permanentemente.</p> :
          <dl><dt>E-mail</dt><dd>{selecionado.email}</dd><dt>ID</dt><dd>{selecionado.id}</dd></dl>}
        <div className="acoes">{tela === 'excluir' ? <>
          <button className="perigo" disabled={ocupado} onClick={excluir}>Confirmar exclusão</button>
          <button className="secundario" disabled={ocupado} onClick={() => {setErro(''); setTela('detalhe');}}>Cancelar</button></> : <>
          <button onClick={() => setTela('form')}>Editar</button><button className="secundario" onClick={() => setTela('excluir')}>Excluir</button><button className="link" onClick={voltar}>Voltar à lista</button></>}</div>
      </section>}
    </main>
  </>;
}
