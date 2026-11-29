import Cadastro from './components/CadastroContatoProduto.jsx';

const campos = [
  { chave: 'nome', rotulo: 'Nome', limite: 100, obrigatorio: true },
  { chave: 'email', rotulo: 'E-mail', tipo: 'email', limite: 200 },
  { chave: 'telefone', rotulo: 'Telefone', tipo: 'tel', limite: 20 },
];

export default function Contatos() {
  return <Cadastro titulo="Contatos" singular="contato" recurso="contatos" campos={campos} />;
}
