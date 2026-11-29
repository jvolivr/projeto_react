import Cadastro from './components/CadastroContatoProduto.jsx';

const campos = [
  { chave: 'referencia', rotulo: 'Referência', limite: 300, obrigatorio: true },
  { chave: 'descricao', rotulo: 'Descrição', limite: 200, inicial: '0' },
  { chave: 'preco', rotulo: 'Preço', limite: 20, inicial: '0' },
  { chave: 'estoque', rotulo: 'Estoque', limite: 200, inicial: '0' },
];

export default function Produtos() {
  return <Cadastro titulo="Produtos" singular="produto" recurso="produtos" campos={campos} />;
}
