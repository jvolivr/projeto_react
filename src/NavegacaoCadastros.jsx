import { useEffect, useState } from 'react';
import Usuarios from './App.jsx';
import Contatos from './Contatos.jsx';
import Produtos from './Produtos.jsx';
import './navegacaoCadastros.css';

const paginas = { usuarios: Usuarios, contatos: Contatos, produtos: Produtos };
const nomes = { usuarios: 'Usuários', contatos: 'Contatos', produtos: 'Produtos' };

function paginaAtual() {
  const chave = window.location.hash.slice(1);
  return Object.hasOwn(paginas, chave) ? chave : 'usuarios';
}

export default function NavegacaoCadastros() {
  const [pagina, setPagina] = useState(paginaAtual);
  useEffect(() => {
    const navegar = () => setPagina(paginaAtual());
    window.addEventListener('hashchange', navegar);
    return () => window.removeEventListener('hashchange', navegar);
  }, []);
  useEffect(() => { document.title = nomes[pagina] + ' · Monolito'; }, [pagina]);
  const Tela = paginas[pagina];
  return <>
    <nav className="menu-cadastros" aria-label="Cadastros">
      {Object.entries(nomes).map(([chave, nome]) =>
        <a key={chave} href={'#' + chave} aria-current={chave === pagina ? 'page' : undefined}>{nome}</a>)}
    </nav>
    <Tela />
  </>;
}
