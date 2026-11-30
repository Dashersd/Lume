import React, { useRef } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion';
import { ArrowUpRight } from '@phosphor-icons/react';

const SPRING_CONFIG = { stiffness: 260, damping: 20, mass: 0.45 };

export default function MagneticButton({
  children,
  variant = 'primary',
  href,
  onClick,
  type = 'button',
  icon: Icon = ArrowUpRight,
  showIconCircle = true,
  className = '',
  disabled = false,
  ariaLabel,
}) {
  const ref = useRef(null);
  const reduceMotion = useReducedMotion();

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const x = useSpring(rawX, SPRING_CONFIG);
  const y = useSpring(rawY, SPRING_CONFIG);

  const handleMouseMove = (event) => {
    if (reduceMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);
    rawX.set(offsetX * 0.18);
    rawY.set(offsetY * 0.22);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const variantClasses = {
    primary:
      'bg-gold text-espresso-dark hover:bg-gold-light shadow-gold-glow ring-1 ring-gold-light/50',
    secondary:
      'bg-espresso-mid/80 text-cream hover:bg-espresso-light/85 ring-1 ring-beige/25 hover:ring-gold/55 shadow-roast-soft',
    cream:
      'bg-cream text-espresso-dark hover:bg-cream-dark ring-1 ring-cream/60 shadow-roast-soft',
  };

  const iconCircleClasses = {
    primary: 'bg-espresso-dark/15 text-espresso-dark',
    secondary: 'bg-gold/18 text-gold-light',
    cream: 'bg-espresso/12 text-espresso-dark',
  };

  const baseClasses = [
    'group relative inline-flex items-center justify-center gap-3 whitespace-nowrap rounded-full font-sans text-sm font-semibold tracking-wide',
    showIconCircle ? 'pl-6 pr-2 py-2' : 'px-6 py-3.5',
    'transition-[background-color,box-shadow,border-color,color] duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]',
    'active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none cursor-pointer',
    variantClasses[variant] ?? variantClasses.primary,
    className,
  ].join(' ');

  const content = (
    <>
      <span className="leading-none">{children}</span>
      {showIconCircle && Icon ? (
        <span
          className={[
            'flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)]',
            'group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:scale-105',
            iconCircleClasses[variant] ?? iconCircleClasses.primary,
          ].join(' ')}
        >
          <Icon weight="regular" className="h-4 w-4" aria-hidden="true" />
        </span>
      ) : null}
    </>
  );

  const motionProps = {
    ref,
    style: reduceMotion ? undefined : { x, y },
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    className: baseClasses,
    'aria-label': ariaLabel,
  };

  if (href) {
    return (
      <motion.a href={href} onClick={onClick} {...motionProps}>
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button type={type} onClick={onClick} disabled={disabled} {...motionProps}>
      {content}
    </motion.button>
  );
}
