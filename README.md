# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)

## Portfólio bilíngue / Portafolio bilingüe (PT–ES)

A interface está disponível em português do Brasil e espanhol latino-americano.
A preferência do usuário é salva localmente; sem preferência salva, navegadores
em espanhol recebem ES e os demais recebem PT. Mudar de idioma não altera
links, projetos ou a seleção atual de filtros. A interface não executa mídias
legadas; o primeiro retrato existente no repositório é usado sem alterar o
arquivos originais. Os links antigos de projetos, inclusive ICR3, são preservados.

Para cadastrar um projeto cujo deploy já tenha sido validado, inclua um único
registro com ID exclusivo em `src/components/projects.js` e uma entrada para esse
ID em `projectMeta` com grupo (`web`, `commerce`, `systems` ou `creative`),
tom e descrição em espanhol. Use `titleEs` apenas quando o nome precisar de
tradução. O registro ICR3 mantém sua descrição em português e os dados originais.
Não inclua projetos não publicados, alegações de clientes, pagamentos reais ou
dados operacionais fictícios apresentados como reais.

```bash
npm ci
CI=true npm test -- --watchAll=false --runInBand
npm run build
```

O formulário mantém a integração pública de contato original. Os testes
automatizados usam mock; nenhuma mensagem é enviada durante a validação.

A publicação Vercel usa `dist/`, restrita a código compilado, avisos de dependências e ao primeiro retrato existente; mídias históricas e mapas de código-fonte não são publicados.

Para validar a navegação local, execute `python -m http.server 8796 -b 127.0.0.1 -d dist` em um terminal e `python tests/smoke.py` em outro (requer Playwright e Chromium; configure `CHROMIUM_PATH` se necessário). O teste não envia o formulário.

### Edição América Latina

Carrossel horizontal com navegação por teclado, botões, toque e modo de grade, busca e filtros em português e espanhol. Animações discretas respeitam a preferência por movimento reduzido. Uma única foto de perfil. O conteúdo destaca oportunidades remotas na América Latina sem alegar atuação internacional prévia.
