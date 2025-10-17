import React, { useEffect } from 'react';
import { initI18n } from '../i18n/config';

export function Providers({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initI18n();
  }, []);
  return <>{children}</>;
}
