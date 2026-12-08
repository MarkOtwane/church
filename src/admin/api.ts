import type { Content, ContentKey } from '../data/types';

export class ApiError extends Error {
  status: number;
  constructor(message: string, status: number) {
    super(message);
    this.status = status;
  }
}

async function request<T>(url: string, init: RequestInit = {}): Promise<T> {
  const headers: Record<string, string> = {
    'X-Requested-With': 'dcn-admin',
    ...(init.headers as Record<string, string> | undefined),
  };
  if (init.body && !(init.body instanceof FormData)) headers['Content-Type'] = 'application/json';

  let res: Response;
  try {
    res = await fetch(url, { ...init, headers, credentials: 'same-origin' });
  } catch {
    throw new ApiError('Cannot reach the server. Please check it is running and try again.', 0);
  }
  const data = (await res.json().catch(() => ({}))) as { error?: string };
  if (!res.ok) throw new ApiError(data.error || `Request failed (${res.status})`, res.status);
  return data as T;
}

export type Message = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
  read: boolean;
};

const json = (body: unknown) => JSON.stringify(body);

export const api = {
  me: () => request<{ username: string }>('/api/me'),
  login: (username: string, password: string) =>
    request<{ ok: true; username: string }>('/api/login', { method: 'POST', body: json({ username, password }) }),
  logout: () => request<{ ok: true }>('/api/logout', { method: 'POST', body: json({}) }),
  changePassword: (current: string, next: string) =>
    request<{ ok: true }>('/api/password', { method: 'POST', body: json({ current, next }) }),

  saveSection: <K extends ContentKey>(key: K, value: Content[K]) =>
    request<{ value: Content[K] }>(`/api/content/${key}`, { method: 'PUT', body: json({ value }) }),

  upload: (file: File) => {
    const fd = new FormData();
    fd.append('file', file);
    return request<{ url: string }>('/api/upload', { method: 'POST', body: fd });
  },

  messages: () => request<Message[]>('/api/messages'),
  markMessage: (id: string, read: boolean) =>
    request<Message>(`/api/messages/${id}`, { method: 'PATCH', body: json({ read }) }),
  deleteMessage: (id: string) => request<{ ok: true }>(`/api/messages/${id}`, { method: 'DELETE' }),

  backup: () => request<{ exportedAt: string; content: Content }>('/api/backup'),
  restore: (content: unknown) =>
    request<{ content: Content }>('/api/restore', { method: 'POST', body: json({ content }) }),
};
