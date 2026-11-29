import React, { useEffect, useLayoutEffect, useRef } from 'react';

/** An editable line of text that wraps and grows, so long names are never cut off. */
export const AutoText: React.FC<
  Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'rows'> & { multiline?: boolean }
> = ({
  multiline,
  className = '',
  onKeyDown,
  ...props
}) => {
  const ref = useRef<HTMLTextAreaElement>(null);
  const fit = () => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`; // + 2 for the border
  };

  useLayoutEffect(fit, [props.value]);
  useEffect(() => {
    window.addEventListener('resize', fit);
    document.fonts?.ready.then(fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  return (
    <textarea
      {...props}
      ref={ref}
      rows={1}
      className={`input-inline block resize-none overflow-hidden ${className}`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' && !multiline) e.preventDefault();
        onKeyDown?.(e);
      }}
    />
  );
};
