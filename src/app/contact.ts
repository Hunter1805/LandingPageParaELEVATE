export const WHATSAPP_NUMBER = "5538999908770";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;
export const INSTAGRAM_URL = "https://www.instagram.com/elevateagencia.br/";
export const EMAIL = "elevategerenciamento@gmail.com";

export function whatsappLink(text?: string) {
  return text ? `${WHATSAPP_URL}?text=${encodeURIComponent(text)}` : WHATSAPP_URL;
}

/**
 * Tenta abrir o WhatsApp em nova aba.
 * Retorna false se o navegador bloqueou a janela (pop-up bloqueado).
 */
export function openWhatsApp(url: string): boolean {
  const win = window.open(url, "_blank");
  if (!win) return false;
  try {
    win.opener = null;
  } catch {
    /* ignora */
  }
  return true;
}
