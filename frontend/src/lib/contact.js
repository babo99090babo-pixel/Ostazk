'use client';

import { useEffect } from 'react';
import { create } from 'zustand';
import api from './api';

let pending;
const useContactStore = create((set, get) => ({
  settings: {}, loadedAt: 0,
  load: async () => {
    if (pending) return pending;
    if (Date.now() - get().loadedAt < 60000) return;
    pending = api.get('/settings').then(({ data }) => set({ settings: data || {}, loadedAt: Date.now() }))
      .catch(() => {}).finally(() => { pending = null; });
    return pending;
  },
}));

export function refreshPublicSettings() {
  useContactStore.setState({ loadedAt: 0 });
  return useContactStore.getState().load();
}

export function useContact() {
  const { settings, load } = useContactStore();
  useEffect(() => { load(); }, [load]);
  const phone = settings.contact_phone || '+249991974489';
  let whatsappBase = 'https://wa.me/249991974489';
  try {
    const url = new URL(settings.contact_whatsapp);
    if (url.protocol === 'https:' && url.hostname === 'wa.me' && /^\/\d+$/.test(url.pathname)) whatsappBase = `${url.origin}${url.pathname}`;
  } catch {}
  return {
    phone,
    telephone: `tel:${phone.replace(/[^+0-9]/g, '')}`,
    whatsappBase,
    whatsapp: (message) => `${whatsappBase}?text=${encodeURIComponent(message)}`,
    slogan: settings.platform_slogan || 'أستاذك معاك… تعلّم بالطريقة البتناسبك',
  };
}
