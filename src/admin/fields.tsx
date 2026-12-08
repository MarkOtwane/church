import { useRef, useState, type ChangeEvent } from 'react';
import { ImageIcon, Loader2, Trash2, Upload } from 'lucide-react';
import { api } from './api';
import type { Field } from './schema';

type Rec = Record<string, unknown>;

export function getPath(obj: unknown, path: string): string {
  const v = path.split('.').reduce<unknown>((o, k) => (o as Rec | undefined)?.[k], obj);
  return typeof v === 'string' ? v : '';
}

export function setPath<T>(obj: T, path: string, value: string): T {
  const [head, ...rest] = path.split('.');
  const src = (obj ?? {}) as Rec;
  return {
    ...src,
    [head]: rest.length ? setPath(src[head], rest.join('.'), value) : value,
  } as T;
}

export const inputClass =
  'w-full rounded-lg border border-navy-900/15 bg-white px-3.5 py-2.5 text-sm text-navy-900 outline-none transition placeholder:text-navy-900/35 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20';

function ImageField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function pick(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) return setError('Please choose a JPG, PNG, WebP or GIF image.');
    if (file.size > 6 * 1024 * 1024) return setError('That image is larger than 6 MB. Please choose a smaller one.');
    setBusy(true);
    setError('');
    try {
      const { url } = await api.upload(file);
      onChange(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
      <div className="grid h-28 w-44 shrink-0 place-items-center overflow-hidden rounded-lg border border-dashed border-navy-900/25 bg-ivory-100 text-navy-900/40">
        {value ? (
          <img src={value} alt="Selected" className="h-full w-full object-cover" />
        ) : (
          <ImageIcon size={26} aria-hidden="true" />
        )}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => input.current?.click()}
            disabled={busy}
            className="inline-flex items-center gap-2 rounded-lg bg-navy-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-navy-700 disabled:opacity-60"
          >
            {busy ? <Loader2 size={15} className="animate-spin" /> : <Upload size={15} />}
            {value ? 'Replace photo' : 'Upload photo'}
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange('')}
              className="inline-flex items-center gap-2 rounded-lg border border-navy-900/20 px-4 py-2 text-sm font-semibold transition hover:border-red-400 hover:text-red-600"
            >
              <Trash2 size={15} /> Remove
            </button>
          )}
        </div>
        <input ref={input} type="file" accept="image/jpeg,image/png,image/webp,image/gif" className="sr-only" onChange={pick} />
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="…or paste an image link (https://…)"
          aria-label="Image link"
          className={`${inputClass} mt-2`}
        />
        {error && (
          <p role="alert" className="mt-2 text-sm text-red-600">
            {error}
          </p>
        )}
      </div>
    </div>
  );
}

export function FieldInput({
  field,
  value,
  onChange,
  idPrefix,
}: {
  field: Field;
  value: string;
  onChange: (v: string) => void;
  idPrefix: string;
}) {
  const id = `${idPrefix}-${field.key}`;
  const type = field.type ?? 'text';

  let control;
  if (type === 'image') {
    control = <ImageField value={value} onChange={onChange} />;
  } else if (type === 'textarea') {
    control = (
      <textarea
        id={id}
        rows={field.rows ?? 3}
        value={value}
        placeholder={field.placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    );
  } else if (type === 'select') {
    control = (
      <select id={id} value={value} onChange={(e) => onChange(e.target.value)} className={inputClass}>
        {field.options?.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
        {value && !field.options?.some((o) => o.value === value) && <option value={value}>{value}</option>}
      </select>
    );
  } else {
    control = (
      <input
        id={id}
        type={type === 'date' ? 'date' : 'text'}
        inputMode={type === 'url' ? 'url' : undefined}
        value={value}
        placeholder={field.placeholder}
        onChange={(e) => onChange(e.target.value)}
        className={inputClass}
      />
    );
  }

  return (
    <div className={field.wide || type === 'image' ? 'sm:col-span-2' : ''}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-navy-900">
        {field.label}
      </label>
      {control}
      {field.help && <p className="mt-1.5 text-xs text-navy-900/55">{field.help}</p>}
    </div>
  );
}
