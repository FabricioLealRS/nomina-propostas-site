/* Agenda da supervisão individual: abre e fecha a janela (sem bibliotecas).
   No site final, trocar os botões [data-agenda] pelo link da agenda com pagamento. */
{
  const janela = document.getElementById('janela-agenda');
  for (const b of document.querySelectorAll('[data-agenda]')) b.addEventListener('click', () => janela.showModal());
  janela.addEventListener('click', e => {
    if (e.target === janela || e.target.closest('[data-fechar]')) janela.close();
  });
}
