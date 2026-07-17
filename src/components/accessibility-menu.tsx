'use client';

import { useAppStore } from '../lib/store';
import { Eye, Type, Accessibility } from 'lucide-react';

export default function AccessibilityMenu() {
  const { accessibility, toggleHighContrast, setFontSize, setAccessibleRoutesOnly } = useAppStore();

  const fontSizes: { value: 'normal' | 'large' | 'xlarge'; label: string }[] = [
    { value: 'normal', label: 'A' },
    { value: 'large', label: 'A+' },
    { value: 'xlarge', label: 'A++' },
  ];

  return (
    <div className="flex flex-col gap-3.5 p-3.5 bg-secondary/40 rounded-xl border border-border">
      <div className="flex items-center gap-2 border-b border-border/60 pb-2">
        <Accessibility className="h-4 w-4 text-emerald-400" />
        <span className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
          Accessibility Mode
        </span>
      </div>

      {/* High Contrast Toggle */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Eye className="h-4 w-4" />
          High Contrast
        </span>
        <button
          onClick={toggleHighContrast}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            accessibility.highContrast ? 'bg-primary' : 'bg-muted/40'
          }`}
          aria-label="Toggle high contrast mode"
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-foreground shadow ring-0 transition duration-200 ease-in-out ${
              accessibility.highContrast ? 'translate-x-5 bg-background' : 'translate-x-0'
            }`}
          />
        </button>
      </div>

      {/* Font Size Selector */}
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          <Type className="h-4 w-4" />
          Text Size
        </span>
        <div className="flex border border-border rounded-lg overflow-hidden bg-background">
          {fontSizes.map((size) => (
            <button
              key={size.value}
              onClick={() => setFontSize(size.value)}
              aria-label={size.value === 'normal' ? 'Normal text size' : size.value === 'large' ? 'Large text size' : 'Extra large text size'}
              className={`px-3 py-1 text-xs font-bold transition-all duration-150 ${
                accessibility.fontSize === size.value
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-secondary/40 text-muted-foreground'
              }`}
            >
              {size.label}
            </button>
          ))}
        </div>
      </div>

      {/* Accessible Routing */}
      <div className="flex items-center justify-between border-t border-border/40 pt-2.5">
        <span className="text-sm font-medium text-muted-foreground flex items-center gap-2">
          ♿ Wheelchair Access
        </span>
        <button
          onClick={() => setAccessibleRoutesOnly(!accessibility.accessibleRoutesOnly)}
          className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
            accessibility.accessibleRoutesOnly ? 'bg-primary' : 'bg-muted/40'
          }`}
          aria-label="Toggle wheelchair accessible routes"
        >
          <span
            className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-foreground shadow ring-0 transition duration-200 ease-in-out ${
              accessibility.accessibleRoutesOnly ? 'translate-x-5 bg-background' : 'translate-x-0'
            }`}
          />
        </button>
      </div>
    </div>
  );
}
