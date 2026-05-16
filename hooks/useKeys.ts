'use client';

import { useEffect, useRef } from 'react';

export interface Keys {
  ArrowLeft: boolean;
  ArrowRight: boolean;
  ArrowUp: boolean;
  ArrowDown: boolean;
  KeyA: boolean;
  KeyD: boolean;
  KeyW: boolean;
  KeyS: boolean;
  Space: boolean;
  [key: string]: boolean;
}

export function useKeys(): React.MutableRefObject<Keys> {
  const keys = useRef<Keys>({
    ArrowLeft: false,
    ArrowRight: false,
    ArrowUp: false,
    ArrowDown: false,
    KeyA: false,
    KeyD: false,
    KeyW: false,
    KeyS: false,
    Space: false,
  });

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.code in keys.current) {
        (keys.current as Record<string, boolean>)[e.code] = true;
        // Prevent page scroll on space/arrows
        if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code)) {
          e.preventDefault();
        }
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.code in keys.current) {
        (keys.current as Record<string, boolean>)[e.code] = false;
      }
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  return keys;
}
