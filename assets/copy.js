for (const button of document.querySelectorAll('[data-copy]')) {
  button.hidden = false;
  const label = button.textContent;
  let timer;
  button.addEventListener('click', async () => {
    clearTimeout(timer);
    try {
      await navigator.clipboard.writeText(button.dataset.copy);
      button.textContent = '已复制';
    } catch {
      window.prompt('请复制以下地址', button.dataset.copy);
    }
    timer = setTimeout(() => { button.textContent = label; }, 1800);
  });
}
