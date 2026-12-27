type Props = {
  /** URL do WhatsApp com a mensagem pronta (link alternativo). */
  url: string;
  /** true quando o navegador bloqueou a abertura da nova aba. */
  blocked: boolean;
  /** Tema de cores: "light" para fundo claro, "dark" para fundo escuro. */
  tone?: "light" | "dark";
};

/** Aviso exibido depois do clique em "Continuar no WhatsApp". */
export default function WhatsAppNotice({ url, blocked, tone = "light" }: Props) {
  const box =
    tone === "light"
      ? "border-blue-200 bg-blue-50 text-[#09142c]"
      : "border-white/15 bg-white/5 text-[#e0e3e7]";
  const link = tone === "light" ? "text-blue-700" : "text-[#afc6ff]";

  return (
    <div role="status" aria-live="polite" className={`mt-4 rounded-xl border p-4 text-[0.875rem] leading-relaxed ${box}`}>
      <p className="font-semibold">Abrimos o WhatsApp. Envie a mensagem por lá para concluir.</p>
      <p className="mt-1">
        {blocked ? "Seu navegador bloqueou a nova janela. " : "O WhatsApp não abriu? "}
        <a href={url} target="_blank" rel="noopener noreferrer" className={`font-bold underline ${link}`}>
          Clique aqui para abrir o WhatsApp
        </a>
        .
      </p>
    </div>
  );
}
