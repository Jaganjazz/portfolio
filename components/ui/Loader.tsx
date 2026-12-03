/*
 * From Uiverse.io by anand_4957 - https://uiverse.io/anand_4957/moody-ladybug-99
 * MIT License, Copyright (c) anand_4957 (Anand Kotadiya)
 */

import React from "react";
import styles from "./Loader.module.css";

export interface LoaderProps {
  size?: "sm" | "md" | "lg" | "xl" | number;
  variant?: "accent" | "monochrome";
  progress?: number;
  showProgress?: boolean;
  label?: string;
  className?: string;
}

const SIZE_MAP: Record<string, number> = {
  sm: 28,
  md: 48,
  lg: 64,
  xl: 80,
};

const BASE_STAGE_WIDTH = 280;
const BASE_STAGE_HEIGHT = 110;

export default function Loader({
  size = "md",
  variant = "accent",
  progress,
  showProgress = false,
  label,
  className = "",
}: LoaderProps) {
  const pixelSize = typeof size === "number" ? size : (SIZE_MAP[size] ?? 48);
  const scale = pixelSize / 48;
  const speederColor = variant === "monochrome" ? "#d4d4d8" : "#f4f4f7";

  return (
    <div
      className={`inline-flex flex-col items-center justify-center gap-4 ${className}`}
      role="status"
      aria-label={label || (progress !== undefined ? `Loading ${Math.round(progress)}%` : "Loading")}
    >
      {/* Outer ambient glow wrapper */}
      <div className="relative flex items-center justify-center p-2">
        {variant === "accent" && (
          <div
            className="absolute inset-0 rounded-full blur-2xl bg-violet-600/20 pointer-events-none transition-opacity duration-300"
            style={{ width: pixelSize * 2.4, height: pixelSize * 1.4, margin: "auto" }}
          />
        )}

        <div
          className="relative overflow-hidden"
          style={{
            width: Math.round(BASE_STAGE_WIDTH * scale),
            height: Math.round(BASE_STAGE_HEIGHT * scale),
          }}
        >
          <div
            className={styles.stage}
            style={
              {
                transform: `scale(${scale})`,
                "--speeder-color": speederColor,
              } as React.CSSProperties
            }
          >
            <div className={styles.loader}>
              <span>
                <span />
                <span />
                <span />
                <span />
              </span>
              <div className={styles.base}>
                <span />
                <div className={styles.face} />
              </div>
            </div>
            <div className={styles.longfazers}>
              <span />
              <span />
              <span />
              <span />
            </div>
          </div>
        </div>
      </div>

      {/* Progress & Label Details */}
      {(label || showProgress || progress !== undefined) && (
        <div className="flex flex-col items-center gap-1.5 text-center">
          {label && (
            <span className="text-xs uppercase tracking-[0.25em] font-mono text-zinc-400 font-medium">
              {label}
            </span>
          )}

          {(showProgress || progress !== undefined) && (
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-violet-400 font-semibold tracking-wider">
                {Math.min(100, Math.max(0, Math.round(progress ?? 0)))}%
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
