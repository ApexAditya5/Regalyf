interface RegalfLogoProps {
  size?: number;
  className?: string;
}

export function RegalfLogo({ size = 28, className = 'text-navy' }: RegalfLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      <rect x="1" y="1" width="26" height="26" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M8 20V8H15.5C17.9853 8 19.5 9.34315 19.5 11.5C19.5 13.3 18.4 14.5 16.5 14.9L20 20H17.2L14 15.2H10.5V20H8ZM10.5 13.2H15C16.3 13.2 17 12.6 17 11.6C17 10.6 16.3 10 15 10H10.5V13.2Z"
        fill="currentColor"
      />
      <rect x="21" y="21" width="3" height="3" fill="#B5945B" />
    </svg>
  );
}
