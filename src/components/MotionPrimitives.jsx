import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';

export const EASE_EDITORIAL = [0.22, 1, 0.36, 1];

function useScrollDirection() {
  const [dir, setDir] = useState('down');
  const lastY = useRef(0);

  useEffect(() => {
    lastY.current = Math.max(0, window.scrollY);
    const onScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - lastY.current) > 4) {
        setDir(y > lastY.current ? 'down' : 'up');
        lastY.current = y;
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return dir;
}

export function RevealText({ children, delay = 0, className = '' }) {
  const outerRef = useRef(null);
  const inView = useInView(outerRef, { once: false });
  const dir = useScrollDirection();
  const hiddenY = dir === 'up' ? '-100%' : '100%';

  return (
    <span
      ref={outerRef}
      className={`inline-block overflow-hidden align-bottom pb-1 ${className}`}
    >
      <motion.span
        className="inline-block"
        initial={{ y: '100%', opacity: 0 }}
        animate={inView ? { y: '0%', opacity: 1 } : { y: hiddenY, opacity: 0 }}
        transition={{
          duration: 0.65,
          delay: inView ? delay : 0,
          ease: EASE_EDITORIAL,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function BlurFade({
  children,
  delay = 0,
  yOffset = 14,
  duration = 0.55,
  className = '',
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });
  const dir = useScrollDirection();
  const hiddenY = dir === 'up' ? -yOffset : yOffset;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: hiddenY }}
      transition={{
        duration,
        delay: inView ? delay : 0,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerContainer({ children, className = '' }) {
  return <div className={className}>{children}</div>;
}

export function StaggerItem({ children, delay = 0, className = '' }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });
  const dir = useScrollDirection();
  const hiddenY = dir === 'up' ? -14 : 14;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 14, scale: 0.985 }}
      animate={
        inView
          ? { opacity: 1, y: 0, scale: 1 }
          : { opacity: 0, y: hiddenY, scale: 0.985 }
      }
      transition={{
        duration: 0.5,
        delay: inView ? delay : 0,
        ease: EASE_EDITORIAL,
      }}
    >
      {children}
    </motion.div>
  );
}

export function ParallaxImage({ src, alt, className = '', imgClassName = '' }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.img
        src={src}
        alt={alt}
        style={{ y, scale: 1.1 }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
}

export function CountUp({ target, suffix = '', duration = 1.25 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: false });
  const [count, setCount] = useState(target);

  useEffect(() => {
    if (!inView) return;
    const startTime = performance.now();
    let frameId;

    const tick = (now) => {
      const elapsed = (now - startTime) / 1000;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(target * eased));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function MagneticWrap({ children, className = '', strength = 0.2 }) {
  const ref = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const handleMove = (e) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const y = (e.clientY - (rect.top + rect.height / 2)) * strength;
    setPos({ x, y });
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
      animate={{ x: pos.x, y: pos.y }}
      transition={{ type: 'spring', stiffness: 300, damping: 20, mass: 0.4 }}
      className={`inline-block ${className}`}
    >
      {children}
    </motion.div>
  );
}
