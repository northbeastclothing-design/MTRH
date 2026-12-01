import React from 'react';
import SlidingPillGroup from './SlidingPillGroup';

export type CodexViewMode = 'tree' | 'web';

const WEB_ACCENT = '#b6a6ff';

interface CodexViewToggleProps {
  value: CodexViewMode;
  onChange: (mode: CodexViewMode) => void;
  isDark: boolean;
  /** compact = desktop search panel, large = mobile bottom tray (matches the 38px search input) */
  size?: 'compact' | 'large';
}

/**
 * TREE / WEB switch for the Codex: a grey pill track with a coloured pill that slides to the selected view.
 * Shared by the desktop search panel (CodexPage) and the mobile bottom tray (App) so both stay identical.
 */
export default function CodexViewToggle({ value, onChange, isDark, size = 'compact' }: CodexViewToggleProps) {
  const large = size === 'large';
  const height = large ? 38 : 26;
  const inset = 3;
  const text = isDark ? '#ffffff' : '#000000';

  return (
    <div
      style={{
        display: 'inline-flex',
        height,
        padding: inset,
        boxSizing: 'border-box',
        borderRadius: height / 2,
        background: isDark ? '#262626' : '#ececec',
        flexShrink: 0
      }}
    >
      <SlidingPillGroup<CodexViewMode>
        ariaLabel="Codex view"
        value={value}
        onSelect={(mode) => { if (mode !== value) onChange(mode); }}
        height={height - inset * 2}
        gap={0}
        inactiveFg={isDark ? '#999999' : '#666666'}
        hoverFg={text}
        buttonStyle={{
          padding: large ? '0 16px' : '0 12px',
          fontFamily: '"Space Mono", monospace',
          fontSize: large ? '10px' : '9px',
          fontWeight: 700,
          letterSpacing: '0.08em'
        }}
        options={[
          {
            value: 'tree',
            activeBg: text,
            activeFg: isDark ? '#000000' : '#ffffff',
            render: () => 'TREE'
          },
          {
            value: 'web',
            activeBg: WEB_ACCENT,
            activeFg: '#000000',
            render: (active) => (
              <>
                <span
                  style={{
                    width: '6px',
                    height: '6px',
                    borderRadius: '50%',
                    background: active ? '#000000' : WEB_ACCENT,
                    boxShadow: active ? 'none' : `0 0 6px ${WEB_ACCENT}`,
                    transition: 'background 0.2s ease, box-shadow 0.2s ease'
                  }}
                />
                WEB
              </>
            )
          }
        ]}
      />
    </div>
  );
}
