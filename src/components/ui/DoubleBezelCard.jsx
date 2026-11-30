import React, { useRef } from 'react';

/**
 * Architectural Double-Bezel Enclosure
 * Outer warm roast shell with subtle concentric inner core and optional warm gold cursor spotlight.
 * Updates CSS custom properties directly on DOM node to avoid React re-renders.
 */
export default function DoubleBezelCard({
  children,
  className = '',
  innerClassName = '',
  spotlight = true,
  as: Tag = 'div',
  ...rest
}) {
  const outerRef = useRef(null);

  const handlePointerMove = (event) => {
    if (!spotlight || !outerRef.current) return;
    const rect = outerRef.current.getBoundingClientRect();
    outerRef.current.style.setProperty('--spot-x', `${event.clientX - rect.left}px`);
    outerRef.current.style.setProperty('--spot-y', `${event.clientY - rect.top}px`);
  };

  return (
    <Tag
      ref={outerRef}
      onPointerMove={handlePointerMove}
      className={[
        'group/bezel relative rounded-[2rem] p-1.5 bg-espresso-light/35 ring-1 ring-beige/14 shadow-roast-soft transition-[box-shadow,border-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
        className,
      ].join(' ')}
      {...rest}
    >
      {spotlight ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[2rem] opacity-0 transition-opacity duration-500 group-hover/bezel:opacity-100"
          style={{
            background:
              'radial-gradient(360px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(223, 186, 73, 0.22), transparent 65%)',
          }}
        />
      ) : null}

      <div
        className={[
          'relative h-full w-full overflow-hidden rounded-[calc(2rem-0.375rem)] bg-espresso-mid/95 shadow-[inset_0_1px_0_rgba(248,244,236,0.1)]',
          innerClassName,
        ].join(' ')}
      >
        {children}
      </div>
    </Tag>
  );
}
