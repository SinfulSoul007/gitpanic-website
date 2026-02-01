'use client';

import { useTheme } from './ThemeProvider';

interface ThemeLogoProps {
  className?: string;
  alt?: string;
}

export default function ThemeLogo({ className, alt = "Git Panic Logo" }: ThemeLogoProps) {
  const { resolvedTheme } = useTheme();

  const logoSrc = resolvedTheme === 'light'
    ? '/Gitpanic_Logo_Black.svg'
    : '/Gitpanic_Logo.svg';

  return (
    <img
      src={logoSrc}
      alt={alt}
      className={className}
    />
  );
}
