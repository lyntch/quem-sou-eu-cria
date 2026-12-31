import React from 'react';

export interface AvatarDefinition {
  id: string;
  name: string;
  bg: string;
  renderSvg: () => React.ReactNode;
}

export const AVATARS: AvatarDefinition[] = [
  {
    id: 'juliet',
    name: 'Cria Juliet',
    bg: '#C6F135',
    renderSvg: () => (
      <>
        <circle cx="32" cy="34" r="18" fill="#F6C69F" stroke="#141413" strokeWidth="2.6" />
        <path d="M15 28 C16 14, 48 14, 49 28 C44 22, 20 22, 15 28Z" fill="#141413" />
        <path d="M14 31 L29 29 L32 33 L35 29 L50 31 L47 38 L35 37 L32 34 L29 37 L17 38 Z" fill="#2541FF" stroke="#141413" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M19 32 L25 32" stroke="#C6F135" strokeWidth="2" strokeLinecap="round" />
        <path d="M38 32 L44 32" stroke="#C6F135" strokeWidth="2" strokeLinecap="round" />
        <path d="M25 43 Q32 48 39 42" fill="none" stroke="#141413" strokeWidth="2.6" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'caramelo',
    name: 'Caramelo',
    bg: '#FFD29D',
    renderSvg: () => (
      <>
        <ellipse cx="16" cy="30" rx="6" ry="12" transform="rotate(14 16 30)" fill="#B86B28" stroke="#141413" strokeWidth="2.5" />
        <ellipse cx="48" cy="30" rx="6" ry="12" transform="rotate(-14 48 30)" fill="#B86B28" stroke="#141413" strokeWidth="2.5" />
        <circle cx="32" cy="34" r="17" fill="#E39744" stroke="#141413" strokeWidth="2.6" />
        <ellipse cx="32" cy="40" rx="9" ry="7" fill="#F9E3C2" />
        <circle cx="25" cy="31" r="2.6" fill="#141413" />
        <circle cx="39" cy="31" r="2.6" fill="#141413" />
        <ellipse cx="32" cy="37" rx="4" ry="2.8" fill="#141413" />
        <path d="M29 42 Q32 49 35 42 Z" fill="#FF4D2D" stroke="#141413" strokeWidth="1.8" />
      </>
    ),
  },
  {
    id: 'capivara',
    name: 'Capivara Zen',
    bg: '#A7F3D0',
    renderSvg: () => (
      <>
        <circle cx="19" cy="21" r="5" fill="#8B6342" stroke="#141413" strokeWidth="2.4" />
        <circle cx="45" cy="21" r="5" fill="#8B6342" stroke="#141413" strokeWidth="2.4" />
        <rect x="14" y="21" width="36" height="30" rx="14" fill="#A67C52" stroke="#141413" strokeWidth="2.6" />
        <path d="M29 14 Q33 8 38 14 Q33 17 29 14 Z" fill="#22C55E" stroke="#141413" strokeWidth="2" />
        <path d="M21 32 Q25 30 28 32" fill="none" stroke="#141413" strokeWidth="2.6" strokeLinecap="round" />
        <path d="M36 32 Q40 30 43 32" fill="none" stroke="#141413" strokeWidth="2.6" strokeLinecap="round" />
        <ellipse cx="32" cy="40" rx="10" ry="6" fill="#7C5636" />
        <circle cx="28" cy="39" r="1.6" fill="#141413" />
        <circle cx="36" cy="39" r="1.6" fill="#141413" />
        <path d="M29 44 Q32 46 35 44" fill="none" stroke="#141413" strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'gatofone',
    name: 'Gato da Call',
    bg: '#93C5FD',
    renderSvg: () => (
      <>
        <path d="M14 33 C14 14, 50 14, 50 33" fill="none" stroke="#141413" strokeWidth="4" strokeLinecap="round" />
        <polygon points="18,28 21,15 30,23" fill="#2B2D42" stroke="#141413" strokeWidth="2.4" strokeLinejoin="round" />
        <polygon points="46,28 43,15 34,23" fill="#2B2D42" stroke="#141413" strokeWidth="2.4" strokeLinejoin="round" />
        <circle cx="32" cy="36" r="16" fill="#2B2D42" stroke="#141413" strokeWidth="2.6" />
        <rect x="11" y="29" width="7" height="14" rx="3.5" fill="#FF4D2D" stroke="#141413" strokeWidth="2.2" />
        <rect x="46" y="29" width="7" height="14" rx="3.5" fill="#FF4D2D" stroke="#141413" strokeWidth="2.2" />
        <circle cx="26" cy="35" r="3.2" fill="#C6F135" />
        <circle cx="38" cy="35" r="3.2" fill="#C6F135" />
        <circle cx="26" cy="35" r="1.3" fill="#141413" />
        <circle cx="38" cy="35" r="1.3" fill="#141413" />
        <path d="M29 41 L32 43 L35 41" fill="none" stroke="#F4F1EA" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: 'pato',
    name: 'Pato de Boné',
    bg: '#FFE047',
    renderSvg: () => (
      <>
        <circle cx="32" cy="36" r="16" fill="#FFFDF5" stroke="#141413" strokeWidth="2.6" />
        <path d="M16 26 C18 14, 46 14, 48 26 Z" fill="#2541FF" stroke="#141413" strokeWidth="2.4" />
        <rect x="36" y="22" width="18" height="5" rx="2.5" fill="#FF4D2D" stroke="#141413" strokeWidth="2.2" />
        <circle cx="25" cy="34" r="2.6" fill="#141413" />
        <circle cx="39" cy="34" r="2.6" fill="#141413" />
        <ellipse cx="32" cy="42" rx="10" ry="5" fill="#FF8C24" stroke="#141413" strokeWidth="2.4" />
        <path d="M26 42 Q32 45 38 42" fill="none" stroke="#141413" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'cafe',
    name: 'Cafezinho',
    bg: '#FFA38F',
    renderSvg: () => (
      <>
        <path d="M24 14 Q22 10 26 8" fill="none" stroke="#141413" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M32 14 Q30 9 34 7" fill="none" stroke="#141413" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M40 14 Q38 10 42 8" fill="none" stroke="#141413" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M46 27 C54 27, 54 41, 46 41" fill="none" stroke="#141413" strokeWidth="3.5" strokeLinecap="round" />
        <rect x="16" y="20" width="30" height="30" rx="8" fill="#FFFFFF" stroke="#141413" strokeWidth="2.6" />
        <rect x="19" y="23" width="24" height="6" rx="3" fill="#4A2C1D" />
        <circle cx="26" cy="36" r="2.8" fill="#141413" />
        <circle cx="36" cy="36" r="2.8" fill="#141413" />
        <path d="M27 43 Q31 46 35 43" fill="none" stroke="#141413" strokeWidth="2.2" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'alien',
    name: 'Alien do Rolê',
    bg: '#C4B5FD',
    renderSvg: () => (
      <>
        <line x1="23" y1="20" x2="18" y2="11" stroke="#141413" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="18" cy="10" r="3.2" fill="#C6F135" stroke="#141413" strokeWidth="2.2" />
        <line x1="41" y1="20" x2="46" y2="11" stroke="#141413" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="46" cy="10" r="3.2" fill="#C6F135" stroke="#141413" strokeWidth="2.2" />
        <path d="M16 32 C16 17, 48 17, 48 32 C48 46, 39 53, 32 53 C25 53, 16 46, 16 32 Z" fill="#84E150" stroke="#141413" strokeWidth="2.6" />
        <ellipse cx="25" cy="33" rx="4.5" ry="6" transform="rotate(-14 25 33)" fill="#141413" />
        <ellipse cx="39" cy="33" rx="4.5" ry="6" transform="rotate(14 39 33)" fill="#141413" />
        <circle cx="24" cy="31" r="1.4" fill="#FFFFFF" />
        <circle cx="38" cy="31" r="1.4" fill="#FFFFFF" />
        <path d="M28 44 Q32 46 36 43" fill="none" stroke="#141413" strokeWidth="2.4" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'sapo',
    name: 'Sapo Coroado',
    bg: '#67E8F9',
    renderSvg: () => (
      <>
        <polygon points="24,18 26,10 32,14 38,10 40,18" fill="#FFE047" stroke="#141413" strokeWidth="2.2" strokeLinejoin="round" />
        <circle cx="22" cy="24" r="6.5" fill="#4ADE80" stroke="#141413" strokeWidth="2.5" />
        <circle cx="42" cy="24" r="6.5" fill="#4ADE80" stroke="#141413" strokeWidth="2.5" />
        <ellipse cx="32" cy="38" rx="19" ry="14" fill="#4ADE80" stroke="#141413" strokeWidth="2.6" />
        <circle cx="22" cy="24" r="2.6" fill="#141413" />
        <circle cx="42" cy="24" r="2.6" fill="#141413" />
        <circle cx="19" cy="39" r="3" fill="#FF8DA1" opacity="0.8" />
        <circle cx="45" cy="39" r="3" fill="#FF8DA1" opacity="0.8" />
        <path d="M22 40 Q32 47 42 40" fill="none" stroke="#141413" strokeWidth="2.6" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: 'robo',
    name: 'Robô Gambiarra',
    bg: '#F9A8D4',
    renderSvg: () => (
      <>
        <line x1="32" y1="20" x2="35" y2="10" stroke="#141413" strokeWidth="2.6" strokeLinecap="round" />
        <circle cx="35" cy="9" r="3.4" fill="#FF4D2D" stroke="#141413" strokeWidth="2.2" />
        <rect x="14" y="20" width="36" height="30" rx="8" fill="#E5E7EB" stroke="#141413" strokeWidth="2.6" />
        <rect x="20" y="27" width="24" height="11" rx="4" fill="#141413" />
        <rect x="24" y="30" width="5" height="5" rx="1" fill="#C6F135" />
        <rect x="35" y="30" width="5" height="5" rx="1" fill="#C6F135" />
        <path d="M24 44 L28 42 L32 44 L36 42 L40 44" fill="none" stroke="#141413" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: 'raposa',
    name: 'Raposa Street',
    bg: '#FDBA74',
    renderSvg: () => (
      <>
        <polygon points="15,28 16,12 29,21" fill="#FF5A1F" stroke="#141413" strokeWidth="2.5" strokeLinejoin="round" />
        <polygon points="49,28 48,12 35,21" fill="#FF5A1F" stroke="#141413" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M15 33 C15 19, 49 19, 49 33 C49 45, 39 51, 32 51 C25 51, 15 45, 15 33 Z" fill="#FF5A1F" stroke="#141413" strokeWidth="2.6" />
        <path d="M16 36 Q24 38 32 49 Q40 38 48 36 Q46 50 32 51 Q18 50 16 36 Z" fill="#FFFDF5" />
        <circle cx="25" cy="33" r="2.6" fill="#141413" />
        <circle cx="39" cy="33" r="2.6" fill="#141413" />
        <polygon points="29,40 35,40 32,44" fill="#141413" />
      </>
    ),
  },
  {
    id: 'pinguim',
    name: 'Pinguim Detetive',
    bg: '#BAE6FD',
    renderSvg: () => (
      <>
        <circle cx="32" cy="36" r="17" fill="#1E293B" stroke="#141413" strokeWidth="2.6" />
        <ellipse cx="32" cy="39" rx="12" ry="12" fill="#FFFFFF" />
        <rect x="20" y="14" width="24" height="6" rx="2" fill="#8B5E3C" stroke="#141413" strokeWidth="2.2" />
        <line x1="15" y1="20" x2="49" y2="20" stroke="#141413" strokeWidth="3" strokeLinecap="round" />
        <circle cx="26" cy="33" r="2.4" fill="#141413" />
        <circle cx="38" cy="33" r="4.6" fill="none" stroke="#FFE047" strokeWidth="2.5" />
        <circle cx="38" cy="33" r="2.2" fill="#141413" />
        <polygon points="28,39 36,39 32,44" fill="#FF8C24" stroke="#141413" strokeWidth="2" strokeLinejoin="round" />
      </>
    ),
  },
  {
    id: 'fantasma',
    name: 'Fantasma AFK',
    bg: '#DDD6FE',
    renderSvg: () => (
      <>
        <path
          d="M17 49 L17 31 C17 19, 47 19, 47 31 L47 49 L41 44 L36 49 L32 44 L28 49 L23 44 Z"
          fill="#FFFFFF"
          stroke="#141413"
          strokeWidth="2.6"
          strokeLinejoin="round"
        />
        <circle cx="26" cy="32" r="2.8" fill="#141413" />
        <circle cx="38" cy="32" r="2.8" fill="#141413" />
        <ellipse cx="32" cy="38" rx="3" ry="3.5" fill="#2541FF" stroke="#141413" strokeWidth="1.8" />
      </>
    ),
  },
];

export function getAvatar(id?: string): AvatarDefinition {
  return AVATARS.find((a) => a.id === id) ?? AVATARS[0];
}

export function PlayerAvatar({
  avatarId,
  size = 44,
  className = '',
}: {
  avatarId?: string;
  size?: number;
  className?: string;
}) {
  const av = getAvatar(avatarId);
  return (
    <div
      style={{ width: size, height: size, backgroundColor: av.bg }}
      className={`shrink-0 rounded-xl border-2 border-[#141413] overflow-hidden flex items-center justify-center shadow-[2px_2px_0_var(--shadow)] ${className}`}
      title={av.name}
    >
      <svg viewBox="0 0 64 64" width={size} height={size} aria-hidden="true">
        {av.renderSvg()}
      </svg>
    </div>
  );
}
