import { useState } from 'react';

export default function FormularioUsuario({ usuario, ocupado, salvar, cancelar }) {
  const [nome, setNome] = useState(usuario?.nome ?? '');
  const [email, setEmail] = useState(usuario?.email ?? '');
  const [senha, setSenha] = useState('');
  function enviar(evento) {
    evento.preventDefault();
    const dados = { nome: nome.trim(), email: email.trim() };
    if (senha) dados.senha = senha;
    salvar(dados);
  }
  return <form onSubmit={enviar} className="painel formulario">
    <h2>{usuario ? 'Editar usuário' : 'Novo usuário'}</h2>
    <label>Nome<input required autoFocus maxLength={100} pattern=".*\S.*" value={nome} onChange={e => setNome(e.target.value)} /></label>
    <label>E-mail<input required type="email" maxLength={200} value={email} onChange={e => setEmail(e.target.value)} /></label>
    <label>{usuario ? 'Nova senha (opcional)' : 'Senha'}<input type="password" autoComplete="new-password" required={!usuario} maxLength={20} value={senha} onChange={e => setSenha(e.target.value)} /></label>
    <div className="acoes"><button disabled={ocupado}>Salvar</button><button type="button" className="secundario" disabled={ocupado} onClick={cancelar}>Cancelar</button></div>
  </form>;
}
