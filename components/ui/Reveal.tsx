"use client";

import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState, type ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  once?: boolean;
};

export function Reveal({
  children,
  className,
  delay = 0,
  y = 24,
  once = true,
}: RevealProps) {
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(Boolean(reduce));

  // Safety net: never leave content stuck at opacity 0 (locale switches, hydration).
  useEffect(() => {
    if (reduce) {
      setVisible(true);
      return;
    }
    const timeout = window.setTimeout(() => setVisible(true), 900 + delay * 1000);
    return () => window.clearTimeout(timeout);
  }, [reduce, delay]);

  if (reduce) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      animate={visible ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.15, margin: "0px 0px -5% 0px" }}
      onViewportEnter={() => setVisible(true)}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}
