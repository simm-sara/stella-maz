# stella-maz

Site da Stella Maz, educadora física: força e fisiologia aplicadas a quem quer treinar por muitos anos. O site é o hub da marca, com a consultoria em primeiro plano e o Corra de Boa (guia de corrida) como produto separado.

São três páginas estáticas, sem build. O cabeçalho e o rodapé se repetem nas três: ao mudar um link, mude em todas.

O visual segue a [identidade visual 2027](https://claude.ai/artifact/9y4FZniHYTpn696j5eVKSU): preto e branco na frente, um pastel por seção e a fibra do logo como grafismo. Os textos são sempre a Stella falando em primeira pessoa.

## Publicar no GitHub Pages

1. No GitHub, abra **Settings → Pages** deste repositório.
2. Em **Build and deployment**, escolha **Source: Deploy from a branch**.
3. Selecione o branch **`main`** e a pasta **`/ (root)`**, e clique em **Save**.
4. Em um ou dois minutos o site fica disponível em `https://stellamaz.com.br/`.

O arquivo `.nojekyll` faz o Pages servir os arquivos como estão, sem processar com Jekyll.

### Domínio próprio

O site usa o domínio **stellamaz.com.br**, registrado no Registro.br. O arquivo `CNAME` guarda essa configuração para o GitHub Pages: não apague.

No DNS do Registro.br:

| Nome | Tipo | Valor |
|---|---|---|
| (vazio) | A | `185.199.108.153` |
| (vazio) | A | `185.199.109.153` |
| (vazio) | A | `185.199.110.153` |
| (vazio) | A | `185.199.111.153` |
| `www` | CNAME | `simm-sara.github.io` |

Em **Settings → Pages**, a opção **Enforce HTTPS** precisa estar marcada. O endereço também aparece nas tags `og:url` e `og:image` das três páginas.

### Endereços das páginas

O GitHub Pages abre `consultoria.html` em `/consultoria`, sem o final `.html`. Nos links entre as páginas, use o endereço curto (`href="consultoria"`). Esses links não funcionam abrindo o arquivo direto do computador, só em um servidor.

## Estrutura

| Arquivo | O que é |
|---|---|
| `index.html` | Página inicial |
| `consultoria.html` | Página da consultoria, em `/consultoria` |
| `corradeboa.html` | Página do guia, em `/corradeboa`, com a compra marcada como "em breve" |
| `corra-de-boa.html` | Só redireciona o endereço antigo para `/corradeboa` |
| `css/site.css`, `js/site.js` | Estilos e scripts das três páginas |
| `fonts/` | Archivo (títulos e textos), Fragment Mono (medidas) e Reenie Beanie (nota à mão) |
| `img/logo-*.svg`, `img/favicon.svg` | Logo oficial e ícone da aba |
| `img/stella-*.webp` | Fotos da Stella tratadas em preto e branco |
| `img/recorte-branco.svg`, `img/recorte-preto.svg`, `img/ondas-preto.svg` | Grafismos que saem do símbolo do logo |
| `img/simbolo-*.svg`, `img/stella-reticula.svg` | Símbolo e figura em pontos usados nas aberturas |
| `img/corra-de-boa.svg` | Selo do guia de corrida |
| `img/compartilhar.jpg` | Imagem que aparece quando o link é compartilhado |

## Abrir a venda do Corra de Boa

Em `corradeboa.html`, o cartão de compra tem um comentário que explica onde colocar o link de pagamento. Tire também a fita "em breve" dessa página e da inicial.

## A definir

- [ ] Plataforma e link de compra do Corra de Boa
- [ ] Número comercial de WhatsApp. Até lá, os botões de contato abrem uma mensagem para @movingstella no Instagram
- [ ] Valores da consultoria e do Corra de Boa, que ficaram fora do site
- [ ] Página da série "Isso funciona?", que entra quando houver 3 episódios prontos
- [ ] Depoimentos confirmados, com autorização de quem escreveu
- [ ] Canal do YouTube
