import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';

const SPRING = { type: 'spring', stiffness: 520, damping: 40 } as const;

export interface SlidingPillOption<T extends string> {
  value: T;
  /** colour of the sliding pill while this option is selected */
  activeBg: string;
  /** text colour of this option while selected */
  activeFg: string;
  title?: string;
  render: (active: boolean) => React.ReactNode;
}

interface SlidingPillGroupProps<T extends string> {
  options: SlidingPillOption<T>[];
  value: T;
  /** called on every click, including on the option that is already selected */
  onSelect: (value: T) => void;
  ariaLabel: string;
  inactiveFg: string;
  hoverFg: string;
  height?: number;
  gap?: number;
  buttonStyle?: React.CSSProperties;
}

/**
 * Row of pill options where one coloured pill slides to (and resizes for) the selected option.
 * Options may differ in width: the pill measures the selected button, and re-measures when a label,
 * a spinner or a late-loading web font changes its size.
 */
export default function SlidingPillGroup<T extends string>({
  options,
  value,
  onSelect,
  ariaLabel,
  inactiveFg,
  hoverFg,
  height = 24,
  gap = 4,
  buttonStyle
}: SlidingPillGroupProps<T>) {
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [box, setBox] = useState<{ x: number; w: number } | null>(null);
  const [hovered, setHovered] = useState<T | null>(null);
  const activeIndex = options.findIndex(o => o.value === value);
  const active = activeIndex >= 0 ? options[activeIndex] : null;

  const measure = useCallback(() => {
    const el = btnRefs.current[activeIndex];
    if (!el) { setBox(null); return; }
    const next = { x: el.offsetLeft, w: el.offsetWidth };
    setBox(prev => (prev && prev.x === next.x && prev.w === next.w ? prev : next));
  }, [activeIndex]);

  // every render, before paint (a no-op when nothing moved)
  useLayoutEffect(measure);
  // size changes that happen without a re-render here, e.g. Space Mono finishing loading
  useEffect(() => {
    const ro = new ResizeObserver(measure);
    btnRefs.current.forEach(b => { if (b) ro.observe(b); });
    return () => ro.disconnect();
  }, [measure, options.length]);

  return (
    <div role="radiogroup" aria-label={ariaLabel} style={{ position: 'relative', display: 'flex', alignItems: 'center', gap, height }}>
      {box && active && (
        <motion.span
          aria-hidden
          initial={false}
          animate={{ x: box.x, width: box.w, backgroundColor: active.activeBg }}
          transition={SPRING}
          style={{ position: 'absolute', top: 0, left: 0, height, borderRadius: height / 2, pointerEvents: 'none' }}
        />
      )}
      {options.map((o, i) => {
        const isActive = i === activeIndex;
        return (
          <motion.button
            key={o.value}
            ref={(el: HTMLButtonElement | null) => { btnRefs.current[i] = el; }}
            type="button"
            role="radio"
            aria-checked={isActive}
            title={o.title}
            onClick={() => onSelect(o.value)}
            // mouse only, so a tap on a phone doesn't leave a sticky hover colour behind
            onPointerEnter={(e) => { if (e.pointerType === 'mouse') setHovered(o.value); }}
            onPointerLeave={() => setHovered(h => (h === o.value ? null : h))}
            initial={false}
            animate={{ color: isActive ? o.activeFg : (hovered === o.value ? hoverFg : inactiveFg) }}
            transition={{ duration: 0.2 }}
            style={{
              position: 'relative',
              zIndex: 1,
              height,
              border: 'none',
              background: 'transparent',
              borderRadius: height / 2,
              cursor: isActive ? 'default' : 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '5px',
              whiteSpace: 'nowrap',
              boxSizing: 'border-box',
              ...buttonStyle
            }}
          >
            {o.render(isActive)}
          </motion.button>
        );
      })}
    </div>
  );
}
