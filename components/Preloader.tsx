"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

export default function Preloader() {
  const [progress, setProgress] = useState(0);
  const [fadeOut, setFadeOut] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const progressInterval: ReturnType<typeof setInterval>[] = [];
    let fadeTimeout: ReturnType<typeof setTimeout> | undefined;
    let hideTimeout: ReturnType<typeof setTimeout> | undefined;
    let animationFrame: number | undefined;

    try {
      if (sessionStorage.getItem("hasVisited")) {
        animationFrame = window.requestAnimationFrame(() => {
          setHidden(true);
        });

        return () => {
          if (animationFrame !== undefined) {
            window.cancelAnimationFrame(animationFrame);
          }
        };
      }
    } catch {
      // De preloader blijft werken wanneer sessionStorage niet beschikbaar is.
    }

    let currentProgress = 0;

    progressInterval.push(
      setInterval(() => {
        currentProgress = Math.min(currentProgress + 5, 100);
        setProgress(currentProgress);

        if (currentProgress >= 100) {
          progressInterval.forEach(clearInterval);

          fadeTimeout = setTimeout(() => {
            setFadeOut(true);

            hideTimeout = setTimeout(() => {
              try {
                sessionStorage.setItem("hasVisited", "true");
              } catch {
                // Geen probleem wanneer sessionStorage niet beschikbaar is.
              }

              setHidden(true);
            }, 250);
          }, 100);
        }
      }, 15)
    );

    return () => {
      progressInterval.forEach(clearInterval);

      if (fadeTimeout !== undefined) {
        clearTimeout(fadeTimeout);
      }

      if (hideTimeout !== undefined) {
        clearTimeout(hideTimeout);
      }

      if (animationFrame !== undefined) {
        window.cancelAnimationFrame(animationFrame);
      }
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[10000] bg-cream-beige flex flex-col items-center justify-center transition-opacity duration-400 ${
        fadeOut ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      <Image
        src="/images/logo.webp"
        alt="Marley's Kraamzorg"
        width={200}
        height={100}
        priority
        className="h-20 w-auto mb-6"
        style={{
          animation:
            "preloaderLogo 600ms cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards",
        }}
      />

      <div className="w-[120px] h-0.5 bg-berry-dark/10 rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full origin-left"
          style={{
            transform: `scaleX(${progress / 100})`,
            transition: "transform 30ms linear",
          }}
        />
      </div>

      <style>{`
        @keyframes preloaderLogo {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
      `}</style>
    </div>
  );
}
