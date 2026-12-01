import { DOCUMENT } from '@angular/common';
import { effect, inject, Injectable, signal } from '@angular/core';
import { AuthService } from './auth.service';

export type ThemeId = 'default' | 'light' | 'emerald' | 'crimson' | 'ocean' | 'slate';

export interface ThemeOption {
  id: ThemeId;
  name: string;
}

export const themeOptions: readonly ThemeOption[] = [
  { id: 'default', name: 'Midnight Gold' },
  { id: 'light', name: 'Daylight' },
  { id: 'emerald', name: 'Emerald' },
  { id: 'crimson', name: 'Crimson' },
  { id: 'ocean', name: 'Ocean' },
  { id: 'slate', name: 'Slate' },
];

const themeStorageKey = 'strain_theme';
const validThemes = new Set<ThemeId>(themeOptions.map((t) => t.id));

@Injectable({
  providedIn: 'root',
})
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly authService = inject(AuthService);

  private readonly themeSignal = signal<ThemeId>('default');
  readonly currentTheme = this.themeSignal.asReadonly();

  constructor() {
    effect(() => {
      if (!this.authService.isAuthenticated()) {
        this.themeSignal.set('default');
        this.applyTheme('default');
        return;
      }

      const savedTheme = this.readSavedTheme();
      this.themeSignal.set(savedTheme);
      this.applyTheme(savedTheme);
    });
  }

  /**
   * Updates the active theme for authenticated users and persists it.
   */
  setTheme(theme: ThemeId): void {
    if (!this.authService.isAuthenticated()) {
      return;
    }

    this.themeSignal.set(theme);
    this.applyTheme(theme);
    localStorage.setItem(themeStorageKey, theme);
  }

  private applyTheme(theme: ThemeId): void {
    const root = this.document.documentElement;
    if (theme === 'default') {
      root.removeAttribute('data-theme');
      return;
    }

    root.setAttribute('data-theme', theme);
  }

  private readSavedTheme(): ThemeId {
    const saved = localStorage.getItem(themeStorageKey) as ThemeId | null;
    if (saved && validThemes.has(saved)) {
      return saved;
    }

    return 'default';
  }
}
