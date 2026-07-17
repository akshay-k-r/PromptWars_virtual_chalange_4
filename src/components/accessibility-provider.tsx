'use client';

import { useEffect } from 'react';
import { useAppStore } from '../lib/store';

export default function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const { accessibility, fetchZonesFromSupabase, subscribeToRealTimeZones, language } = useAppStore();

  useEffect(() => {
    fetchZonesFromSupabase();
    const unsubscribe = subscribeToRealTimeZones();
    return () => unsubscribe();
  }, [fetchZonesFromSupabase, subscribeToRealTimeZones]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const root = document.documentElement;
    const body = document.body;

    // Toggle high contrast theme
    if (accessibility.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }

    // Reset and apply custom font sizing classes
    body.classList.remove('font-large', 'font-xlarge');
    if (accessibility.fontSize === 'large') {
      body.classList.add('font-large');
    } else if (accessibility.fontSize === 'xlarge') {
      body.classList.add('font-xlarge');
    }
  }, [accessibility.highContrast, accessibility.fontSize]);

  return <>{children}</>;
}
