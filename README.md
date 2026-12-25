# Site BT: proposta não oficial de redesign da Bodytech

Estudo conceitual da home da [Bodytech](https://www.bodytech.com.br/pt/), em Angular 22, com o Design System Bodytech V2. **Não é o site oficial** e não tem vínculo com a empresa. Marca, logo, fotos e nomes de programas pertencem à Bodytech.

No ar: https://akalixtogamer-lgtm.github.io/site-bt/

## Rodar

Precisa do Node 22.22.3 ou 24.15 em diante.

```
npm ci
npm start        abre em http://localhost:4200
npm run build    gera dist/site-bt/browser e confere a segurança
```

Cada envio para a `main` publica o site sozinho.

## Onde fica cada coisa

```
src/app/dados/       textos, listas, fotos e a regra dos planos
src/app/secoes/      uma seção da página por arquivo
src/app/comum/       cabeçalho, rodapé, foto e ícone
src/styles/          tokens do design system e estilos
public/              fotos e logos
ferramentas/         política de segurança e conferência do build
```

- Para mudar um texto ou uma foto, edite só `src/app/dados/site.ts`.
- Foto nova: coloque em `public/fotos` e anote as medidas em `src/app/dados/fotos.ts`. As fotos aparecem sempre inteiras.
- [Design system no Figma](https://www.figma.com/design/dWVoc1PCsTnH3FtqDsRubc), páginas V2.

## Por que Angular

A home sozinha não precisaria. O projeto prevê mais páginas (academias, horários, planos, diferenciais, kids e franquia) que repetem cabeçalho, cartões, fotos e filtros; com componentes, cada peça existe uma vez só. O HTML é gerado no build, então a página abre com o conteúdo pronto, antes do JavaScript.

## Segurança

O site não tem servidor, login, banco de dados, cookies nem formulário de envio. As respostas do achador de plano ficam só na tela.

**O que está ativo**
- Política de segurança (CSP): só arquivos do próprio site carregam. Scripts embutidos ou de fora e conexões externas são bloqueados.
- Trusted Types e verificação de integridade dos arquivos.
- Fontes e imagens hospedadas aqui, sem rastreadores.
- Links externos não informam de onde a pessoa veio.
- Fotos sem metadados (local, data, câmera).
- Publicação com permissões mínimas, ações presas ao commit e pacotes sem código de instalação.
- `ferramentas/seguranca.mjs` confere tudo isso e para a publicação se algo falhar.

**Limites do GitHub Pages:** não permite cabeçalhos próprios, então não dá para impedir que outro site mostre este dentro de uma moldura (`frame-ancestors`). O risco é baixo, porque não há login nem ação sensível.

**Se um dia houver matrícula, login ou contato:** isso pede um servidor, validação do lado dele, proteção contra robôs, HTTPS com cabeçalhos próprios e adequação à LGPD.
