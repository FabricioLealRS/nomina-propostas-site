# Nômina · 5 propostas de site (HTML + CSS puro)

Abra `index.html` para comparar as cinco. Cada proposta está em `proposta-N/`:
- `index.html`: página inicial completa (site de uma página, com âncoras no menu)
- `cursos.html`: segunda página, com catálogo filtrável, trilha de Memória e registro de interesse (`assets/css/cursos.css` e `assets/js/cursos.js`)
- `politica.html`: Política de Privacidade e Termos de Uso (modelo para revisão jurídica)
- `assets/css/estilo.css`: base comum da marca + estilo próprio da proposta
- `assets/img/`: logotipos, símbolo e estampas oficiais em SVG (do Projeto de Marca)
- `assets/fonts/`: Glossy (títulos) e JUST Sans (textos) em WOFF2

A JUST Sans tem EULA própria: confirmar com a agência a licença de uso web antes de publicar o site definitivo.
Tudo entre colchetes é para a Nômina preencher.

Para o Elementor grátis: cada <section> vira uma seção/container; o formulário precisa de um
plugin (o widget de formulário é do Elementor Pro), e o filtro de cursos da proposta 5 é CSS puro.

Na página de cursos, os filtros e as janelas usam um JavaScript pequeno, sem bibliotecas. Falta ligar os botões
de compra à Hotmart e o registro de interesse à lista de e-mails.
