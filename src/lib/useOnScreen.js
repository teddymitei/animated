import { useEffect, useRef, useState } from "react";

// True while the element is on (or just about to enter) the screen, so animations can rest when nobody sees them.
export function useOnScreen(margin = "150px") {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: margin });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [margin]);
  return [ref, visible];
}
