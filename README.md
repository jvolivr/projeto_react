# Cadastros React

Frontend React + Vite com as telas de Usuários, Contatos e Produtos. Usa o monolito externo em https://github.com/jvolivr/monolito. Os registros são gravados no banco configurado nesse monolito.

1. No primeiro terminal, abra o seu monolito já configurado e execute npm start. A configuração padrão do frontend espera a API na porta 3000. "npm start"
2. No segundo terminal, abra a pasta cadastros-react extraída deste ZIP. Com Node.js 24, execute npm ci e depois npm run dev.
3. Abra o endereço Local mostrado pelo Vite e selecione a entidade no menu. Use Ver detalhes para editar ou excluir um cadastro.

O proxy em vite.config.js encaminha /api/usuarios, /api/contatos e /api/produtos ao Express. Se a API estiver em outro endereço, copie .env.example para .env na raiz do frontend, ajuste API_ORIGEM e reinicie o Vite.

Se a listagem de Produtos retornar erro 500, confira no monolito a função listar em controllers/api/ProdutosController.js. Para o model com campo referencia, use:

    const produtos = await Produto.findAll({ order: [["referencia", "ASC"]] });

npm run build gera a versão de distribuição do frontend.
