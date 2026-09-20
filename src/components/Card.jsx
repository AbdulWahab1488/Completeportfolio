import React from "react";
import { motion } from "framer-motion";
import { cn } from "../utils/cn";

export function Card({ title, subtitle, className, children, headerActions, id }) {
  return (
    <motion.div
      id={id}
      className={cn(
        "relative overflow-hidden rounded-3xl bg-slate-900 border border-white/5 p-6 md:p-8 transition-all duration-500 group",
        "hover:border-accent/30 hover:shadow-[0_10px_40px_-15px_rgba(255,1,79,0.3)] hover:-translate-y-1",
        className
      )}
      initial={{ opacity: 0, y: 20 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: [1, 1.003, 1],
        boxShadow: [
          "0 0 0 0 rgba(0, 0, 0, 0)",
          "0 0 35px 3px rgba(255, 1, 79, 0.2)",
          "0 0 0 0 rgba(0, 0, 0, 0)",
        ],
      }}
      whileHover={{ scale: 1.01, transition: { duration: 0.2 } }}
      transition={{
        default: { duration: 0.5 },
        scale: {
          repeat: Infinity,
          duration: 3.5,
          ease: "easeInOut",
        },
        boxShadow: {
          repeat: Infinity,
          duration: 3.5,
          ease: "easeInOut",
        },
      }}
    >
      <div className="relative z-10">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/5">
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-white group-hover:text-accent transition-colors font-sans tracking-tight">
              {title}
            </h3>
            {subtitle && (
              <p className="text-slate-400 text-sm font-mono uppercase tracking-widest mt-1">
                {subtitle}
              </p>
            )}
          </div>
          {headerActions && (
            <div className="flex flex-wrap items-center gap-2">
              {headerActions}
            </div>
          )}
        </div>
        <div className="text-slate-300">
          {children}
        </div>
      </div>

      {/* Background Gradient Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-800/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 pointer-events-none" />
      <div className="absolute -right-6 -bottom-6 w-32 h-32 bg-accent/10 blur-3xl rounded-full group-hover:bg-accent/25 transition-all duration-500 pointer-events-none" />
    </motion.div>
  );
}

export default Card;
