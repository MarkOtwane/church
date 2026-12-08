import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowUp, CheckCircle2, ChevronDown, ExternalLink, Loader2, Plus, RotateCcw, Save, Trash2, TriangleAlert } from 'lucide-react';
import { defaultContent, useContent } from '../context/ContentContext';
import { api } from './api';
import { FieldInput, getPath, setPath } from './fields';
import type { SectionCfg } from './schema';

type Item = Record<string, string>;
const newId = () => Math.random().toString(36).slice(2, 10);

export default function SectionEditor({ cfg }: { cfg: SectionCfg }) {
  const content = useContent();
  const saved: unknown = content[cfg.contentKey];

  const [draft, setDraft] = useState<unknown>(() => structuredClone(saved));
  const [openId, setOpenId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  const dirty = JSON.stringify(draft) !== JSON.stringify(saved);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener('beforeunload', warn);
    return () => window.removeEventListener('beforeunload', warn);
  }, [dirty]);

  useEffect(() => {
    if (!status?.ok) return;
    const t = setTimeout(() => setStatus(null), 4000);
    return () => clearTimeout(t);
  }, [status]);

  async function save() {
    setSaving(true);
    setStatus(null);
    try {
      const res = await api.saveSection(cfg.contentKey, draft as never);
      content.setSection(cfg.contentKey, res.value as never);
      setDraft(structuredClone(res.value));
      setStatus({ ok: true, msg: 'Saved. Your changes are now live on the website.' });
    } catch (e) {
      setStatus({ ok: false, msg: e instanceof Error ? e.message : 'Could not save' });
    } finally {
      setSaving(false);
    }
  }

  function discard() {
    setDraft(structuredClone(saved));
    setStatus(null);
  }

  function resetToDefault() {
    if (!window.confirm('Replace this section with the original starting content? Unsaved edits here will be lost. (You still need to press Save to publish it.)')) return;
    setDraft(structuredClone(defaultContent[cfg.contentKey]));
  }

  const items = cfg.kind === 'list' ? (draft as Item[]) : [];
  const setItems = (next: Item[]) => setDraft(next);

  function addItem() {
    const blank: Item = { id: newId() };
    for (const f of cfg.fields) blank[f.key] = '';
    Object.assign(blank, cfg.blank);
    setItems(cfg.addToTop ? [blank, ...items] : [...items, blank]);
    setOpenId(blank.id);
  }

  function move(index: number, dir: -1 | 1) {
    const j = index + dir;
    if (j < 0 || j >= items.length) return;
    const next = [...items];
    [next[index], next[j]] = [next[j], next[index]];
    setItems(next);
  }

  function remove(index: number) {
    const label = items[index][cfg.titleKey ?? ''] || `this ${cfg.itemName}`;
    if (!window.confirm(`Delete "${label}"? This cannot be undone once you save.`)) return;
    setItems(items.filter((_, i) => i !== index));
  }

  function updateItem(index: number, key: string, value: string) {
    setItems(items.map((it, i) => (i === index ? setPath(it, key, value) : it)));
  }

  return (
    <div>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-4xl text-navy-900">{cfg.title}</h1>
          <p className="mt-2 max-w-2xl text-sm text-navy-900/65">{cfg.description}</p>
        </div>
        <Link
          to={cfg.viewPath}
          target="_blank"
          className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-gold-600 hover:text-gold-500"
        >
          View on website <ExternalLink size={15} />
        </Link>
      </div>

      {/* sticky save bar */}
      <div className="sticky top-0 z-20 -mx-4 mt-6 border-b border-navy-900/10 bg-ivory-100/95 px-4 py-3 backdrop-blur sm:-mx-8 sm:px-8">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={save}
            disabled={!dirty || saving}
            className="inline-flex items-center gap-2 rounded-lg bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 transition hover:bg-gold-400 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            Save changes
          </button>
          <button
            type="button"
            onClick={discard}
            disabled={!dirty || saving}
            className="rounded-lg border border-navy-900/20 px-4 py-2.5 text-sm font-semibold transition hover:border-navy-900/50 disabled:opacity-40"
          >
            Discard
          </button>
          <button
            type="button"
            onClick={resetToDefault}
            className="ml-auto inline-flex items-center gap-1.5 text-xs font-semibold text-navy-900/55 transition hover:text-navy-900"
          >
            <RotateCcw size={13} /> Reset to original
          </button>
          <div className="w-full text-sm" aria-live="polite">
            {dirty && !status && <span className="font-semibold text-amber-700">You have unsaved changes.</span>}
            {status && (
              <span className={`inline-flex items-center gap-2 font-semibold ${status.ok ? 'text-green-700' : 'text-red-600'}`}>
                {status.ok ? <CheckCircle2 size={16} /> : <TriangleAlert size={16} />}
                {status.msg}
              </span>
            )}
          </div>
        </div>
      </div>

      {cfg.kind === 'object' ? (
        <div className="mt-8 grid gap-5 rounded-2xl bg-white p-6 shadow-soft sm:grid-cols-2 sm:p-8">
          {cfg.fields.map((f) => (
            <FieldInput
              key={f.key}
              idPrefix={cfg.id}
              field={f}
              value={getPath(draft, f.key)}
              onChange={(v) => setDraft(setPath(draft, f.key, v))}
            />
          ))}
        </div>
      ) : (
        <div className="mt-8">
          <button
            type="button"
            onClick={addItem}
            className="mb-5 inline-flex items-center gap-2 rounded-lg bg-navy-900 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-navy-700"
          >
            <Plus size={16} /> Add {cfg.itemName}
          </button>

          {items.length === 0 && (
            <p className="rounded-2xl border border-dashed border-navy-900/25 p-10 text-center text-sm text-navy-900/60">
              Nothing here yet. Click “Add {cfg.itemName}” to create the first one.
            </p>
          )}

          <ul className="space-y-3">
            {items.map((item, i) => {
              const open = openId === item.id;
              const title = (cfg.titleKey && item[cfg.titleKey]) || `Untitled ${cfg.itemName}`;
              const sub = cfg.subtitleKey ? item[cfg.subtitleKey] : '';
              return (
                <li key={item.id} className={`rounded-2xl bg-white shadow-soft ring-1 ${open ? 'ring-gold-500/50' : 'ring-transparent'}`}>
                  <div className="flex items-center gap-2 p-3 sm:p-4">
                    <button
                      type="button"
                      onClick={() => setOpenId(open ? null : item.id)}
                      aria-expanded={open}
                      className="flex min-w-0 flex-1 items-center gap-3 text-left"
                    >
                      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-navy-900 text-xs font-bold text-gold-300">
                        {i + 1}
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-navy-900">{title}</span>
                        {sub && <span className="block truncate text-xs text-navy-900/55">{sub}</span>}
                      </span>
                      <ChevronDown size={18} className={`ml-auto shrink-0 text-navy-900/50 transition ${open ? 'rotate-180' : ''}`} />
                    </button>
                    <div className="flex shrink-0 gap-1">
                      <IconBtn label="Move up" onClick={() => move(i, -1)} disabled={i === 0}>
                        <ArrowUp size={16} />
                      </IconBtn>
                      <IconBtn label="Move down" onClick={() => move(i, 1)} disabled={i === items.length - 1}>
                        <ArrowDown size={16} />
                      </IconBtn>
                      <IconBtn label={`Delete ${title}`} onClick={() => remove(i)} danger>
                        <Trash2 size={16} />
                      </IconBtn>
                    </div>
                  </div>
                  {open && (
                    <div className="grid gap-5 border-t border-navy-900/10 p-5 sm:grid-cols-2 sm:p-6">
                      {cfg.fields.map((f) => (
                        <FieldInput
                          key={f.key}
                          idPrefix={`${cfg.id}-${item.id}`}
                          field={f}
                          value={getPath(item, f.key)}
                          onChange={(v) => updateItem(i, f.key, v)}
                        />
                      ))}
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

function IconBtn({
  children,
  label,
  onClick,
  disabled,
  danger,
}: {
  children: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      title={label}
      aria-label={label}
      onClick={onClick}
      disabled={disabled}
      className={`grid h-9 w-9 place-items-center rounded-lg text-navy-900/60 transition disabled:opacity-25 ${
        danger ? 'hover:bg-red-50 hover:text-red-600' : 'hover:bg-ivory-100 hover:text-navy-900'
      }`}
    >
      {children}
    </button>
  );
}
