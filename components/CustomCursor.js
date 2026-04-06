import { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const cursorRef = useRef(null);
  const dotRef = useRef(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    if (!cursor || !dot) return;

    let cx = -100, cy = -100, tx = -100, ty = -100;
    let hovering = false;

    const move = (e) => {
      tx = e.clientX;
      ty = e.clientY;
      dot.style.left = tx + 'px';
      dot.style.top = ty + 'px';
    };

    const tick = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      cursor.style.left = cx + 'px';
      cursor.style.top = cy + 'px';
      requestAnimationFrame(tick);
    };

    const addHover = () => {
      hovering = true;
      cursor.classList.add('cursor--hover');
    };
    const removeHover = () => {
      hovering = false;
      cursor.classList.remove('cursor--hover');
    };

    window.addEventListener('mousemove', move, { passive: true });
    requestAnimationFrame(tick);

    const observe = () => {
      document.querySelectorAll('a, button, [data-cursor]').forEach(el => {
        el.addEventListener('mouseenter', addHover);
        el.addEventListener('mouseleave', removeHover);
      });
    };
    observe();
    const observer = new MutationObserver(observe);
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', move);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      <div ref={cursorRef} className="cursor" />
      <div ref={dotRef} className="cursor-dot" />
      <style jsx global>{`
        .cursor {
          position: fixed;
          width: 40px;
          height: 40px;
          border: 1px solid rgba(196,181,253,0.3);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99999;
          transform: translate(-50%, -50%);
          transition: width 0.4s cubic-bezier(0.16,1,0.3,1),
                      height 0.4s cubic-bezier(0.16,1,0.3,1),
                      border-color 0.3s,
                      background 0.3s;
          mix-blend-mode: difference;
        }
        .cursor--hover {
          width: 64px;
          height: 64px;
          border-color: rgba(196,181,253,0.5);
          background: rgba(196,181,253,0.06);
        }
        .cursor-dot {
          position: fixed;
          width: 5px;
          height: 5px;
          background: var(--accent);
          border-radius: 50%;
          pointer-events: none;
          z-index: 99999;
          transform: translate(-50%, -50%);
          mix-blend-mode: difference;
        }
        @media (max-width: 768px), (hover: none) {
          .cursor, .cursor-dot { display: none; }
        }
      `}</style>
    </>
  );
}
