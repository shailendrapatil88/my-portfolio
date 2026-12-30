import { Hct, SchemeFidelity, argbFromHex, hexFromArgb } from '@material/material-color-utilities';

/**
 * Each shape in the hero is a Material seed colour. The full light and dark
 * schemes are generated here at build time, so the browser only gets CSS.
 */
export const seeds = [
  { id: 'cookie', label: 'Leaf', hex: '#2f8f3a' },
  { id: 'clover', label: 'Sky', hex: '#0a84c6' },
  { id: 'sunny', label: 'Marigold', hex: '#e0a100' },
  { id: 'pill', label: 'Coral', hex: '#e5484d' },
  { id: 'gem', label: 'Orchid', hex: '#b03fb8' },
] as const;

const vars = (hex: string, dark: boolean) => {
  const s = new SchemeFidelity(Hct.fromInt(argbFromHex(hex)), dark, 0);
  const roles = {
    primary: s.primary,
    'on-primary': s.onPrimary,
    'primary-container': s.primaryContainer,
    'on-primary-container': s.onPrimaryContainer,
    'secondary-container': s.secondaryContainer,
    'on-secondary-container': s.onSecondaryContainer,
    'tertiary-container': s.tertiaryContainer,
    'on-tertiary-container': s.onTertiaryContainer,
    surface: s.surface,
    'surface-high': s.surfaceContainerHigh,
    'on-surface': s.onSurface,
    'on-surface-variant': s.onSurfaceVariant,
  };
  return Object.entries(roles)
    .map(([name, argb]) => `--${name}:${hexFromArgb(argb)}`)
    .join(';');
};

export const schemeCss = seeds
  .map(({ id, hex }, i) => {
    const sel = i === 0 ? `:root,:root[data-seed=${id}]` : `:root[data-seed=${id}]`;
    const scope = (theme: string) => sel.split(',').map((s) => `${s}${theme}`).join(',');
    return [
      `${sel}{${vars(hex, false)}}`,
      `@media(prefers-color-scheme:dark){${scope(':not([data-theme=light])')}{${vars(hex, true)}}}`,
      `${scope('[data-theme=dark]')}{${vars(hex, true)}}`,
    ].join('');
  })
  .join('');
