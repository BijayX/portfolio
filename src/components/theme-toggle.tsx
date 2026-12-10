'use client';

import { useTheme } from 'next-themes';

import { Button } from '@/components/button';
import { Icons } from '@/components/icons';

export const ThemeToggle = () => {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label="Switch between light and dark theme"
      onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
    >
      <Icons.sun className="size-[18px] dark:hidden" />
      <Icons.moon className="hidden size-[18px] dark:block" />
    </Button>
  );
};
