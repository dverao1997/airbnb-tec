function initCopyToClipboard(): void {
  document.addEventListener("click", async (event) => {
    const target = (event.target as HTMLElement)?.closest<HTMLElement>(
      "[data-copy-value]"
    );
    if (!target) return;

    event.preventDefault();
    const value = target.dataset.copyValue ?? "";
    const successText = target.dataset.copySuccess ?? "✅";
    const originalText = target.textContent;

    await navigator.clipboard.writeText(value);
    target.textContent = successText;
    setTimeout(() => {
      target.textContent = originalText;
    }, 1500);
  });
}

initCopyToClipboard();
