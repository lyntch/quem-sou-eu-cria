import { useEffect, useState } from 'react';
import { Expand, Info, UserRound, X } from 'lucide-react';

interface IdentityPhotoProps {
  src?: string | null;
  alt: string;
  className?: string;
  fallbackLabel?: string;
  onZoom?: () => void;
}

function getInitials(label: string): string {
  const parts = label.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function resolveAssetUrl(src?: string | null): string | null {
  if (!src) return null;
  if (/^https?:\/\//i.test(src) || src.startsWith('data:')) return src;
  const base = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');
  const cleanPath = src.startsWith('/') ? src : `/${src}`;
  return `${base}${cleanPath}`;
}

export function IdentityPhoto({
  src,
  alt,
  className = 'h-24 w-full',
  fallbackLabel,
  onZoom,
}: IdentityPhotoProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const resolvedSrc = resolveAssetUrl(src);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [resolvedSrc]);

  const showImage = Boolean(resolvedSrc) && !failed;
  const Wrapper = onZoom ? 'button' : 'div';

  return (
    <Wrapper
      type={onZoom ? 'button' : undefined}
      onClick={onZoom}
      aria-label={onZoom ? `Ampliar foto de ${alt}` : undefined}
      className={`group relative block overflow-hidden rounded-lg border-2 border-[#141413] bg-[var(--surface-alt)] text-left ${
        onZoom ? 'cursor-zoom-in' : ''
      } ${className}`}
    >
      {showImage ? (
        <>
          {!loaded && <div className="absolute inset-0 animate-pulse bg-[var(--bg-subtle)]" />}
          <img
            src={resolvedSrc!}
            alt={alt}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onLoad={() => setLoaded(true)}
            onError={() => setFailed(true)}
            className={`h-full w-full object-cover object-top transition duration-200 ${
              loaded ? 'opacity-100' : 'opacity-0'
            } ${onZoom ? 'group-hover:scale-[1.03]' : ''}`}
          />
          {onZoom && (
            <span className="pointer-events-none absolute bottom-1.5 right-1.5 flex h-6 w-6 items-center justify-center rounded-md border border-[#141413] bg-white/90 text-[#141413] opacity-85 shadow-sm transition group-hover:opacity-100">
              <Expand className="h-3.5 w-3.5" />
            </span>
          )}
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center gap-1 bg-[var(--bg-subtle)] px-2 text-center text-[var(--ink-muted)]">
          <UserRound className="h-6 w-6 opacity-60" />
          <span className="font-mono text-xs font-extrabold tracking-wider">
            {getInitials(fallbackLabel || alt)}
          </span>
        </div>
      )}
    </Wrapper>
  );
}

export interface ZoomPhotoData {
  name: string;
  imageUrl?: string | null;
  subtitle?: string | null;
  bio?: string | null;
}

/**
 * Botão "Quem é?" com tooltip no hover (desktop) e abertura de modal ao clicar/tocar (PC + celular).
 */
export function BioInfoButton({
  name,
  bio,
  imageUrl,
  subtitle,
  compact = false,
  align = 'center',
  onOpenModal,
  testId,
}: {
  name: string;
  bio?: string | null;
  imageUrl?: string | null;
  subtitle?: string | null;
  compact?: boolean;
  align?: 'left' | 'center' | 'right';
  onOpenModal: (data: ZoomPhotoData) => void;
  testId?: string;
}) {
  if (!bio) return null;

  const alignClass =
    align === 'left'
      ? 'left-0'
      : align === 'right'
        ? 'right-0'
        : 'left-1/2 -translate-x-1/2';

  return (
    <div className="group/bio relative inline-flex">
      <button
        type="button"
        data-testid={testId}
        onClick={(e) => {
          e.stopPropagation();
          onOpenModal({ name, imageUrl, subtitle, bio });
        }}
        aria-label={`Ver resumo de ${name}`}
        title="Passar o mouse ou clicar para ver quem é"
        className={
          compact
            ? 'flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#141413] bg-white text-[#141413] shadow-[1px_1px_0_var(--shadow)] transition hover:bg-[var(--lime)]'
            : 'inline-flex min-h-[28px] items-center gap-1 rounded-full border-2 border-[#141413] bg-white px-2.5 py-0.5 text-[11px] font-extrabold text-[#141413] shadow-[2px_2px_0_var(--shadow)] transition hover:bg-[var(--lime)]'
        }
      >
        <Info className="h-3.5 w-3.5 shrink-0" />
        {!compact && <span>Quem é?</span>}
      </button>

      {/* Tooltip instantâneo no hover (Desktop) */}
      <div
        role="tooltip"
        className={`pointer-events-none invisible absolute bottom-full z-50 mb-2 hidden w-64 rounded-xl border-2 border-[#141413] bg-[var(--surface)] p-3 text-left text-[var(--ink)] opacity-0 shadow-[4px_4px_0_var(--shadow)] transition duration-150 group-hover/bio:visible group-hover/bio:opacity-100 sm:block ${alignClass}`}
      >
        <p className="font-display text-xs font-extrabold leading-tight">{name}</p>
        {subtitle && (
          <p className="mt-0.5 font-mono text-[10px] font-bold uppercase text-[var(--cobalt-text)]">
            {subtitle}
          </p>
        )}
        <p className="mt-1.5 text-xs font-medium leading-relaxed text-[var(--ink-muted)]">
          {bio}
        </p>
      </div>
    </div>
  );
}

export function PhotoZoomModal({
  photo,
  onClose,
}: {
  photo: ZoomPhotoData | null;
  onClose: () => void;
}) {
  if (!photo) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-3 backdrop-blur-[2px] sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-label={`Detalhes de ${photo.name}`}
    >
      <div
        data-testid="bio-detail-modal"
        className="zine-card w-full max-w-sm overflow-hidden rounded-2xl animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-[var(--border)] bg-[var(--sticker)] px-4 py-3 text-[#141413]">
          <div className="min-w-0">
            {photo.subtitle && (
              <span className="block truncate font-mono text-[10px] font-bold uppercase opacity-75">
                {photo.subtitle}
              </span>
            )}
            <h3 className="truncate font-display text-lg font-extrabold">{photo.name}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar detalhes"
            data-testid="close-bio-modal"
            className="ml-2 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-[#141413] bg-white text-[#141413]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-3 bg-[var(--surface)] p-4 pb-safe">
          {photo.imageUrl && (
            <IdentityPhoto
              src={photo.imageUrl}
              alt={photo.name}
              className="aspect-[4/3] max-h-[42dvh] w-full"
            />
          )}

          {photo.bio ? (
            <div
              data-testid="bio-modal-text"
              className="rounded-xl border-2 border-[var(--border-soft)] bg-[var(--surface-alt)] p-3.5"
            >
              <span className="flex items-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider text-[var(--cobalt-text)]">
                <Info className="h-3.5 w-3.5" /> Resumo rápido
              </span>
              <p className="mt-1.5 text-sm font-medium leading-relaxed text-[var(--ink)]">
                {photo.bio}
              </p>
            </div>
          ) : (
            <p className="text-center text-xs text-[var(--ink-muted)]">
              Identidade personalizada sem resumo cadastrado.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
