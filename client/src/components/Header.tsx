import { useState } from 'react';
import { Check, Copy, LogOut, Moon, Sun, Wifi, WifiOff } from 'lucide-react';
import { Theme } from '../hooks/useTheme';

interface HeaderProps {
  theme: Theme;
  onToggleTheme: () => void;
  connected: boolean;
  roomCode?: string | null;
  onLeaveRoom?: () => void;
}

export function Header({
  theme,
  onToggleTheme,
  connected,
  roomCode,
  onLeaveRoom,
}: HeaderProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyInvite = async () => {
    if (!roomCode) return;
    const baseUrl = `${window.location.origin}${import.meta.env.BASE_URL || '/'}`;
    const url = `${baseUrl}?sala=${encodeURIComponent(roomCode)}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore
    }
  };

  return (
    <header className="sticky top-0 z-30 border-b-2 border-[var(--border)] bg-[var(--surface-glass)] backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-6 sm:py-2.5">
        {/* Marca editorial compacta no mobile */}
        <div className="flex min-w-0 items-center gap-2">
          <div className="flex h-8 w-8 shrink-0 -rotate-3 items-center justify-center rounded-lg border-2 border-[#141413] bg-[var(--lime)] font-display text-base font-extrabold text-[#141413] shadow-[2px_2px_0_var(--shadow)] sm:h-9 sm:w-9 sm:text-lg">
            ?
          </div>
          <div className="min-w-0 leading-tight">
            <div className="flex items-center gap-1.5">
              <span className="truncate font-display text-sm font-extrabold sm:text-lg">
                Quem Sou Eu?
              </span>
              <span className="hidden rounded-md border border-[#141413] bg-[var(--coral)] px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#141413] xs:inline-block sm:inline-block">
                de cria
              </span>
            </div>
            <p className="hidden text-[11px] font-medium text-[var(--ink-muted)] sm:block">
              Identidade na testa • Perguntas de Sim ou Não
            </p>
          </div>
        </div>

        {/* Controles com alvos confortáveis para toque */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {roomCode && (
            <button
              type="button"
              onClick={handleCopyInvite}
              title="Copiar link de convite da sala"
              className="zine-btn flex min-h-[38px] items-center gap-1 rounded-lg bg-[var(--sticker)] px-2 py-1 font-mono text-[11px] font-bold text-[#141413] sm:px-2.5 sm:text-xs"
            >
              <span>{roomCode}</span>
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            </button>
          )}

          <div
            className="hidden items-center gap-1.5 rounded-lg border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-semibold md:flex"
            title={connected ? 'Conectado ao servidor' : 'Reconectando...'}
          >
            {connected ? (
              <>
                <Wifi className="h-3.5 w-3.5 text-emerald-500" />
                <span>Online</span>
              </>
            ) : (
              <>
                <WifiOff className="h-3.5 w-3.5 text-[var(--coral)]" />
                <span>Reconectando</span>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label="Alternar tema claro e escuro"
            data-testid="theme-toggle"
            className="zine-btn flex min-h-[38px] min-w-[38px] items-center justify-center gap-1.5 rounded-lg bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-bold text-[var(--ink)] sm:px-3"
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4 text-[var(--sticker)]" />
                <span className="hidden sm:inline">Claro</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4 text-[var(--cobalt)]" />
                <span className="hidden sm:inline">Escuro</span>
              </>
            )}
          </button>

          {roomCode && onLeaveRoom && (
            <button
              type="button"
              onClick={onLeaveRoom}
              title="Sair da sala"
              aria-label="Sair da sala"
              className="zine-btn flex min-h-[38px] min-w-[38px] items-center justify-center gap-1 rounded-lg bg-[var(--surface-alt)] px-2.5 py-1.5 text-xs font-bold text-[var(--ink)] hover:bg-[var(--coral)] hover:text-[#141413]"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden sm:inline">Sair</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
