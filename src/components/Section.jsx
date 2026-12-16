export function Container({ className = '', children }) {
  return <div className={`mx-auto max-w-[1200px] ${className}`}>{children}</div>;
}

export function Eyebrow({ className = 'text-bronze', children }) {
  return <div className={`text-[13px] font-bold tracking-[0.12em] uppercase ${className}`}>{children}</div>;
}

export function Heading({ className = '', children }) {
  return (
    <h2 className={`text-[30px] leading-[1.15] font-extrabold tracking-[-0.01em] sm:text-[40px] ${className}`}>
      {children}
    </h2>
  );
}
