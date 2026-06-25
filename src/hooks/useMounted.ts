import { useEffect, useState } from "react";

/** True only after the client has hydrated — use to gate motion/animations. */
export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}
