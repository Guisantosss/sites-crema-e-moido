// A animação é o site: fica ligada para todo mundo. Antes ela seguia o "reduzir movimento" do sistema, e em
// computador com os efeitos de animação do Windows desligados o site abria parado e desmontado.
// Quem prefere sem movimento desliga no botão do rodapé; a escolha fica guardada no navegador.
const KEY = "movimento";

function saved(): string | null {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null; // armazenamento bloqueado: segue com animação
  }
}

export const reducedMotion = saved() === "reduzido";

export function initMotionToggle() {
  const btn = document.querySelector<HTMLButtonElement>("[data-motion-toggle]");
  if (!btn) return;
  btn.textContent = reducedMotion ? "Ligar animações" : "Reduzir movimento";
  btn.hidden = false;
  btn.addEventListener("click", () => {
    try {
      if (reducedMotion) localStorage.removeItem(KEY);
      else localStorage.setItem(KEY, "reduzido");
    } catch {
      return;
    }
    location.reload();
  });
}
