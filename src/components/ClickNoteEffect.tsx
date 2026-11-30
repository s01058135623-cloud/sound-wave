import React, { useEffect, useRef, useState } from 'react';

interface SpawnedNote {
  id: number;
  x: number;
  y: number;
}

export const ClickNoteEffect: React.FC = () => {
  const [notes, setNotes] = useState<SpawnedNote[]>([]);
  const nextIdRef = useRef(1);
  const timersRef = useRef<Map<number, number>>(new Map());

  const removeNote = (id: number) => {
    const existingTimer = timersRef.current.get(id);
    if (existingTimer !== undefined) {
      clearTimeout(existingTimer);
      timersRef.current.delete(id);
    }
    setNotes((prev) => prev.filter((n) => n.id !== id));
  };

  useEffect(() => {
    const mobileQuery = window.matchMedia(
      '(max-width: 767px), ((pointer: coarse) and (max-height: 500px))'
    );

    const handleViewportChange = () => {
      if (mobileQuery.matches) {
        timersRef.current.forEach((t) => clearTimeout(t));
        timersRef.current.clear();
        setNotes([]);
      }
    };

    const handleGlobalClick = (e: MouseEvent) => {
      if (mobileQuery.matches) return;

      const target = e.target as Element | null;
      if (!target) return;

      // Trigger when clicking any button, link, icon, or clickable interactive element
      const interactiveEl = target.closest(
        'button, a, [role="button"], .cursor-pointer, svg'
      );
      if (!interactiveEl) return;

      let x = e.clientX;
      let y = e.clientY;

      // Fallback for keyboard-triggered clicks where clientX/clientY are 0
      if (x === 0 && y === 0) {
        const rect = interactiveEl.getBoundingClientRect();
        x = rect.left + rect.width / 2;
        y = rect.top + rect.height / 2;
      }

      const id = nextIdRef.current++;
      setNotes((prev) => [...prev, { id, x, y }]);

      // Safety fallback cleanup only after animation has safely finished
      const timerId = window.setTimeout(() => {
        removeNote(id);
      }, 1350);
      timersRef.current.set(id, timerId);
    };

    // Capture phase ensures target is still mounted even if click triggers navigation/unmount
    window.addEventListener('click', handleGlobalClick, true);
    mobileQuery.addEventListener('change', handleViewportChange);

    return () => {
      window.removeEventListener('click', handleGlobalClick, true);
      mobileQuery.removeEventListener('change', handleViewportChange);
      timersRef.current.forEach((t) => clearTimeout(t));
      timersRef.current.clear();
    };
  }, []);

  if (notes.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="hidden md:block fixed inset-0 pointer-events-none z-[9999] overflow-hidden"
    >
      {notes.map((note) => (
        <div
          key={note.id}
          style={{ left: note.x, top: note.y }}
          onAnimationEnd={(e) => {
            if (e.target === e.currentTarget) {
              removeNote(note.id);
            }
          }}
          className="fixed animate-eighth-note select-none"
        >
          <div className="relative w-[60px] h-[60px] flex items-center justify-center">
            {/* Soft radial glow layer that brightens & dims smoothly */}
            <div
              className="absolute inset-0 rounded-full animate-eighth-note-glow pointer-events-none"
              style={{
                background:
                  'radial-gradient(circle, rgba(255,255,255,0.55) 0%, rgba(255,255,255,0.18) 45%, rgba(255,255,255,0) 72%)',
              }}
            />

            {/* Dim base eighth note for smooth darkening transition */}
            <svg
              width="60"
              height="60"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[60px] h-[60px] relative"
            >
              <ellipse
                cx="8.5"
                cy="17.5"
                rx="4.2"
                ry="3.1"
                transform="rotate(-20 8.5 17.5)"
                fill="rgba(255,255,255,0.38)"
              />
              <path
                d="M12.2 16.5V4.2C12.2 3.8 12.6 3.5 13 3.7C15.5 5 18.2 6.8 18.6 9.8C18.8 11.4 18.1 12.8 17.1 13.7C17.4 11.9 16.6 10.1 14 8.7V16.5H12.2Z"
                fill="rgba(255,255,255,0.38)"
              />
            </svg>

            {/* Pure white bright overlay layer */}
            <svg
              width="60"
              height="60"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="w-[60px] h-[60px] absolute inset-0 animate-eighth-note-bright"
            >
              <ellipse
                cx="8.5"
                cy="17.5"
                rx="4.2"
                ry="3.1"
                transform="rotate(-20 8.5 17.5)"
                fill="#FFFFFF"
              />
              <path
                d="M12.2 16.5V4.2C12.2 3.8 12.6 3.5 13 3.7C15.5 5 18.2 6.8 18.6 9.8C18.8 11.4 18.1 12.8 17.1 13.7C17.4 11.9 16.6 10.1 14 8.7V16.5H12.2Z"
                fill="#FFFFFF"
              />
            </svg>
          </div>
        </div>
      ))}
    </div>
  );
};
