/* Página de cursos da Nômina: filtros e janelas (sem bibliotecas) */
{
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  // Filtros: cada campo (tipo, nivel, modo, etapa) compara com o data-* do item
  const filtrar = form => {
    const lista = document.querySelector(form.dataset.filtra);
    const campos = [...new FormData(form)].filter(([, v]) => v);
    let n = 0;
    for (const li of lista.children) {
      const ok = campos.every(([k, v]) => (li.dataset[k] || '').split(' ').includes(v));
      li.hidden = !ok;
      if (ok) n++;
    }
    const modulos = lista.id === 'lista-modulos';
    form.querySelector('.c-conta').textContent = modulos
      ? (n === 1 ? '1 módulo' : n + ' módulos')
      : (n === 1 ? '1 opção' : n + ' opções');
    const vazio = lista.nextElementSibling;
    if (vazio?.classList.contains('c-vazio')) vazio.hidden = n > 0;
  };
  const formularios = $$('form[data-filtra]');
  for (const f of formularios) {
    f.addEventListener('change', () => filtrar(f));
    f.addEventListener('submit', e => e.preventDefault());
    filtrar(f);
  }
  const catalogo = document.querySelector('[data-filtra="#lista-produtos"]');
  document.querySelector('[data-limpar]').addEventListener('click', () => { catalogo.reset(); filtrar(catalogo); });
  // Atalhos que já abrem o catálogo filtrado, ex.: data-aplica="nivel:iniciantes"
  for (const a of $$('[data-aplica]')) a.addEventListener('click', () => {
    const [campo, valor] = a.dataset.aplica.split(':');
    catalogo.reset();
    catalogo.elements[campo].value = valor;
    filtrar(catalogo);
  });

  // Janelas
  const interesse = document.getElementById('janela-interesse');
  const compra = document.getElementById('janela-compra');
  const abrir = (janela, produto) => {
    for (const el of $$('[data-produto]', janela)) el.textContent = produto;
    janela.showModal();
  };
  const [passo, ok] = $$('.c-passo', interesse);
  const form = interesse.querySelector('form');
  for (const b of $$('[data-interesse]')) b.addEventListener('click', () => {
    passo.hidden = false; ok.hidden = true;
    form.elements.produto.value = b.dataset.interesse;
    abrir(interesse, b.dataset.interesse);
    form.elements.nome.focus();
  });
  for (const b of $$('[data-compra]')) b.addEventListener('click', () => abrir(compra, b.dataset.compra));
  form.addEventListener('submit', e => {
    e.preventDefault();
    // No site final: enviar { produto, nome, email } para a lista da Nômina
    form.reset();
    passo.hidden = true; ok.hidden = false; ok.focus();
  });
  for (const j of [interesse, compra]) j.addEventListener('click', e => {
    if (e.target === j || e.target.closest('[data-fechar]')) j.close();
  });
}
