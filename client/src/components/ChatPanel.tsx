import React, { useEffect, useRef, useState } from 'react';
import { MessageSquare, Send } from 'lucide-react';
import { ChatMessage } from '../types';
import { QUICK_REACTIONS } from '../data/reactions';

interface ChatPanelProps {
  messages: ChatMessage[];
  youId: string;
  onSendChat: (text: string) => void;
  onSendReaction: (reactionId: string) => void;
  compact?: boolean;
  fullHeightMobile?: boolean;
}

export function ChatPanel({
  messages,
  youId,
  onSendChat,
  onSendReaction,
  compact = false,
  fullHeightMobile = false,
}: ChatPanelProps) {
  const [text, setText] = useState('');
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const clean = text.trim();
    if (!clean) return;
    onSendChat(clean);
    setText('');
  };

  return (
    <section
      className={`zine-card flex w-full min-w-0 max-w-full flex-col overflow-hidden rounded-2xl ${
        fullHeightMobile ? 'h-[calc(100dvh-14.5rem)] min-h-[340px] lg:h-auto' : ''
      }`}
    >
      <div className="flex items-center justify-between border-b-2 border-[var(--border-soft)] bg-[var(--surface-alt)] px-3.5 py-2.5 sm:px-4">
        <h3 className="flex items-center gap-2 font-display text-base font-extrabold">
          <MessageSquare className="h-4 w-4 text-[var(--cobalt-text)]" />
          <span>Resenha & Reações</span>
        </h3>
        <span className="font-mono text-[11px] font-bold text-[var(--ink-muted)]">
          ao vivo
        </span>
      </div>

      {/* Reações rápidas / bordões roláveis no mobile sem expandir a largura */}
      <div className="flex w-full min-w-0 max-w-full gap-1.5 overflow-x-auto border-b-2 border-[var(--border-soft)] bg-[var(--surface)] px-3 py-2 no-scrollbar sm:flex-wrap">
        {QUICK_REACTIONS.map((rx) => (
          <button
            key={rx.id}
            type="button"
            onClick={() => onSendReaction(rx.id)}
            className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-lg border border-[var(--border-soft)] bg-[var(--surface-alt)] px-2.5 py-1 text-xs font-bold transition hover:border-[var(--border)] hover:bg-[var(--sticker)] hover:text-[#141413] active:scale-95"
          >
            <span>{rx.emoji}</span>
            <span>{rx.label}</span>
          </button>
        ))}
      </div>

      {/* Feed de mensagens */}
      <div
        ref={listRef}
        className={`flex-1 space-y-2 overflow-y-auto px-3.5 py-3 ${
          fullHeightMobile
            ? 'min-h-0'
            : compact
              ? 'max-h-52 min-h-[140px]'
              : 'max-h-72 min-h-[200px] lg:max-h-[340px]'
        }`}
      >
        {messages.length === 0 ? (
          <p className="py-6 text-center text-xs text-[var(--ink-muted)]">
            Nenhuma mensagem ainda. Mande um salve pra mesa!
          </p>
        ) : (
          messages.map((msg) => {
            if (msg.type === 'system') {
              return (
                <div
                  key={msg.id}
                  className="rounded-lg border border-[var(--border-soft)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-semibold text-[var(--ink-muted)]"
                >
                  {msg.text}
                </div>
              );
            }

            if (msg.type === 'question' || msg.type === 'guess') {
              const isGuess = msg.type === 'guess';
              return (
                <div
                  key={msg.id}
                  className={`rounded-xl border-2 px-3 py-2 text-xs ${
                    isGuess
                      ? 'border-[#141413] bg-[var(--coral-soft)]'
                      : 'border-[var(--cobalt-text)] bg-[var(--cobalt-soft)]'
                  }`}
                >
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider">
                    {isGuess ? '🎯 Palpite' : '❓ Pergunta'} • {msg.playerName}
                  </span>
                  <p className="mt-0.5 font-semibold text-[var(--ink)]">{msg.text}</p>
                </div>
              );
            }

            const isMine = msg.playerId === youId;
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}
              >
                <span className="mb-0.5 px-1 text-[10px] font-bold text-[var(--ink-muted)]">
                  {isMine ? 'Você' : msg.playerName}
                </span>
                <div
                  className={`max-w-[85%] break-words rounded-xl border-2 px-3 py-1.5 text-xs font-medium sm:text-sm ${
                    isMine
                      ? 'border-[#141413] bg-[var(--lime)] text-[#141413]'
                      : 'border-[var(--border-soft)] bg-[var(--surface-alt)] text-[var(--ink)]'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Input 16px no mobile (anti-zoom iOS) */}
      <form
        onSubmit={handleSubmit}
        className="flex gap-2 border-t-2 border-[var(--border-soft)] bg-[var(--surface-alt)] p-2.5"
      >
        <input
          type="text"
          maxLength={240}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Manda uma mensagem..."
          className="zine-input min-h-[44px] w-full rounded-xl px-3 py-2 text-base font-medium sm:text-sm"
        />
        <button
          type="submit"
          aria-label="Enviar mensagem"
          className="zine-btn flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-xl bg-[var(--cobalt)] px-3.5 text-white"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </section>
  );
}
