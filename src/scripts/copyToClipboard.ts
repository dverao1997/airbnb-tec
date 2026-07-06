function initCopyToClipboard(): void {
  document.addEventListener("click", async (event) => {
    const target = (event.target as HTMLElement)?.closest<HTMLElement>(
      "[data-copy-value]"
    );
    if (!target) return;

    event.preventDefault();
    const value = target.dataset.copyValue ?? "";
    const successText = target.dataset.copySuccess ?? "✅";

    try {
      await navigator.clipboard.writeText(value);

      // Target the dedicated label element if it exists, fall back to button's own textContent
      const labelElement = target.querySelector("[data-copy-label]");
      const originalText = labelElement?.textContent ?? target.textContent;
      const elementToUpdate = labelElement ?? target;

      elementToUpdate.textContent = successText;
      setTimeout(() => {
        elementToUpdate.textContent = originalText;
      }, 1500);
    } catch (error) {
      console.error("Failed to copy to clipboard:", error);
    }
  });
}

initCopyToClipboard();
