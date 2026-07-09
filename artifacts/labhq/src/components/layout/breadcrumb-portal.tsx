import React from 'react';
import { createPortal } from 'react-dom';

export function BreadcrumbPortal({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const el = document.getElementById('breadcrumb-portal');
  if (!el) return null;

  return createPortal(children, el);
}
