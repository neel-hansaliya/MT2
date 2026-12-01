"use client";
import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
export default function CustomCursor() {
  const mx = useMotionValue(-100), my = useMotionValue(-100);
  const x = useSpring(mx, { stiffness: 420, damping: 32 });
  const y = useSpring(my, { stiffness: 420, damping: 32 });
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [kind, setKind] = useState<'normal' | 'click' | 'view'>('normal');
  const [down, setDown] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    const update = () => setEnabled(mq.matches);
    update(); mq.addEventListener('change', update);
    const move = (e: MouseEvent) => {
      mx.set(e.clientX); my.set(e.clientY); setVisible(true);
      const el = e.target;
      if (!(el instanceof Element)) return;
      setKind(el.closest('[data-cursor="view"]') ? 'view' : el.closest('a,button,[role="button"]') ? 'click' : 'normal');
    };
    const hide = () => setVisible(false);
    const press = () => setDown(true), release = () => setDown(false);
    window.addEventListener('mousemove', move); document.addEventListener('mouseleave', hide);
    window.addEventListener('blur', hide); window.addEventListener('mousedown', press); window.addEventListener('mouseup', release);
    return () => { mq.removeEventListener('change', update); window.removeEventListener('mousemove', move); document.removeEventListener('mouseleave', hide); window.removeEventListener('blur', hide); window.removeEventListener('mousedown', press); window.removeEventListener('mouseup', release); };
  }, [mx, my]);
  if (!enabled) return null;
  return <motion.div className="custom-cursor" style={{ x, y }} initial={false}
    animate={{ width: kind === 'view' ? 76 : kind === 'click' ? 56 : 15, height: kind === 'view' ? 76 : kind === 'click' ? 56 : 15, opacity: visible ? 1 : 0, scale: down ? 0.82 : 1, backgroundColor: kind === 'normal' ? '#ffffff' : '#e5d2a6' }}
    transition={{ duration: .22 }}>
    {kind !== 'normal' && <span className="cursor-label">{kind === 'view' ? 'VIEW' : 'CLICK'}</span>}
  </motion.div>;
}
