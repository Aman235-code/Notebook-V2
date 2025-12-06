import React from "react";
import { useEffect, useRef, useState } from "react";

/**
 * useDebouncedFlag
 * - setFlag(true) will immediately set flag true
 * - it will automatically set flag false after `delay` ms of inactivity using reset(falseOnIdle)
 * - useful to detect "typing" (when typing -> true, after pause -> false)
 */
export default function useDebouncedFlag(delay = 1000) {
  const [flag, setFlag] = useState(false);
  const timerRef = useRef(null);

  const setTrue = () => {
    setFlag(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  const startReset = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setFlag(false);
    }, delay);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  return { flag, setTrue, startReset, setFlag };
}
