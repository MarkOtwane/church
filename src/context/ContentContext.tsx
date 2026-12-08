import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import defaults from '../data/default-content.json';
import type { Content, ContentKey } from '../data/types';

export const defaultContent = defaults as unknown as Content;

type Ctx = Content & {
  /** true once the first attempt to reach the server has finished (success or not) */
  loaded: boolean;
  /** true if the server answered; false means we are showing built-in defaults */
  online: boolean;
  refresh: () => Promise<void>;
  setSection: <K extends ContentKey>(key: K, value: Content[K]) => void;
  replaceAll: (c: Content) => void;
};

const ContentContext = createContext<Ctx | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(defaultContent);
  const [loaded, setLoaded] = useState(false);
  const [online, setOnline] = useState(false);

  const refresh = useCallback(async () => {
    try {
      const r = await fetch('/api/content', { headers: { Accept: 'application/json' } });
      if (!r.ok) throw new Error('bad status');
      const data = (await r.json()) as Content;
      setContent({ ...defaultContent, ...data });
      setOnline(true);
    } catch {
      setOnline(false);
    } finally {
      setLoaded(true);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const value = useMemo<Ctx>(
    () => ({
      ...content,
      loaded,
      online,
      refresh,
      setSection: (key, v) => setContent((c) => ({ ...c, [key]: v })),
      replaceAll: (c) => setContent({ ...defaultContent, ...c }),
    }),
    [content, loaded, online, refresh],
  );

  if (!loaded) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-navy-900 text-white">
        <div className="flex flex-col items-center gap-4">
          <div className="h-10 w-10 animate-spin rounded-full border-2 border-gold-400 border-t-transparent" />
          <p className="font-display text-xl tracking-wide">Deliverance Church Ndagani</p>
        </div>
      </div>
    );
  }
  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error('useContent must be used inside ContentProvider');
  return ctx;
}
