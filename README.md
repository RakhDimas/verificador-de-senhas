# Verificador de Senha

Aplicação web feita com HTML, CSS e JavaScript puro para avaliar a força de senhas e gerar sugestões mais seguras.

Acesse: https://rakhdimas.github.io/verificador-de-senhas/
## Funcionalidades

### Verificador de força
- Avaliação em tempo real enquanto a senha é digitada.
- 5 critérios, 1 ponto cada:
  - Mínimo de 8 caracteres
  - Letra maiúscula
  - Letra minúscula
  - Número
  - Símbolo
- Classificação:
  - 0 a 2 pontos: **Fraca** (vermelho)
  - 3 a 4 pontos: **Média** (amarelo)
  - 5 pontos: **Forte** (verde)
- Barra de força que muda de largura e cor conforme a pontuação.
- Lista de critérios marcando os que já foram cumpridos.

### Sugestão de senhas
- Gera 5 senhas a partir de uma palavra base (ex: um nome).
- Combina a palavra com palavras aleatórias (animais, ações e objetos), troca letras por símbolos (a → @, o → 0, e → 3) e acrescenta números e símbolos aleatórios.
- Cada clique gera combinações novas, das mais fáceis de lembrar às mais aleatórias.
- Cada sugestão mostra sua força avaliada.
- Ao clicar numa sugestão, ela vai para o campo principal.

### Extras
- Botão para mostrar e esconder a senha.
- Gerador de senha totalmente aleatória e forte.
- Botão para copiar a senha para a área de transferência.

## Tecnologias

- HTML5
- CSS3
- JavaScript

## Como usar

1. Clone o repositório ou baixe os arquivos.
2. Abra o arquivo `index.html` no navegador.

Nenhuma senha é enviada ou armazenada: tudo acontece no próprio navegador.

## Estrutura

```
├── index.html
├── style.css
└── script.js
```
