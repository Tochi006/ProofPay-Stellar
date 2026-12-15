export function StellarLogo({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M16 3C8.82 3 3 8.82 3 16s5.82 13 13 13 13-5.82 13-13S23.18 3 16 3Zm0 22.5C10.76 25.5 6.5 21.24 6.5 16S10.76 6.5 16 6.5 25.5 10.76 25.5 16 21.24 25.5 16 25.5Z"
        fill="currentColor"
        opacity="0.35"
      />
      <path
        d="M10.4 17.3c1.7 1.2 3.6 1.7 5.6 1.7 1.4 0 2.7-.3 4-1l2.6-1.3v3.2l-2.9 1.4c-1.2.6-2.5.8-3.8.8-2.2 0-4.3-.6-6.1-1.9l-2.4-1.6v-2.9l3 1.6Z"
        fill="currentColor"
      />
      <path
        d="M21.6 14.7c-1.7-1.2-3.6-1.7-5.6-1.7-1.4 0-2.7.3-4 1l-2.6 1.3v-3.2l2.9-1.4c1.2-.6 2.5-.8 3.8-.8 2.2 0 4.3.6 6.1 1.9l2.4 1.6v2.9l-3-1.6Z"
        fill="currentColor"
      />
    </svg>
  );
}
