'use client';

import { useState } from 'react';

const EMPTY_GIFT = {
  title: '',
  price: '',
  category: '',
  priority: 10,
  reason: '',
  description: '',
  features: '',
  purchaseLinks: '', // newline-separated "Label | URL"
  images: '', // newline-separated URLs
};

function parseLines(text) {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);
}

export default function GiftForm({ initialGift, onSubmit, onCancel }) {
  const [form, setForm] = useState(() => {
    if (!initialGift) return EMPTY_GIFT;
    return {
      ...initialGift,
      features: (initialGift.features || []).join('\n'),
      images: (initialGift.images || []).join('\n'),
      purchaseLinks: (initialGift.purchaseLinks || [])
        .map((l) => `${l.label} | ${l.url}`)
        .join('\n'),
    };
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    const purchaseLinks = parseLines(form.purchaseLinks).map((line) => {
      const [label, url] = line.split('|').map((s) => s.trim());
      return { label: label || 'buy', url: url || label };
    });

    onSubmit({
      title: form.title,
      price: Number(form.price) || 0,
      category: form.category,
      priority: Number(form.priority) || 10,
      reason: form.reason,
      description: form.description,
      features: parseLines(form.features),
      images: parseLines(form.images),
      purchaseLinks,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 rounded-3xl border border-blush-100 bg-white p-5 shadow-soft">
      <div className="grid gap-3 md:grid-cols-2">
        <input
          required
          placeholder="Title"
          value={form.title}
          onChange={(e) => update('title', e.target.value)}
          className="rounded-xl border border-blush-100 px-3 py-2 text-sm"
        />
        <input
          required
          type="number"
          placeholder="Price (₹)"
          value={form.price}
          onChange={(e) => update('price', e.target.value)}
          className="rounded-xl border border-blush-100 px-3 py-2 text-sm"
        />
        <input
          placeholder="Category (e.g. stationery)"
          value={form.category}
          onChange={(e) => update('category', e.target.value)}
          className="rounded-xl border border-blush-100 px-3 py-2 text-sm"
        />
        <input
          type="number"
          placeholder="Priority (lower shows first)"
          value={form.priority}
          onChange={(e) => update('priority', e.target.value)}
          className="rounded-xl border border-blush-100 px-3 py-2 text-sm"
        />
      </div>

      <input
        placeholder="Reason (short, e.g. 'for cozy nights')"
        value={form.reason}
        onChange={(e) => update('reason', e.target.value)}
        className="w-full rounded-xl border border-blush-100 px-3 py-2 text-sm"
      />

      <textarea
        placeholder="Description"
        value={form.description}
        onChange={(e) => update('description', e.target.value)}
        rows={2}
        className="w-full rounded-xl border border-blush-100 px-3 py-2 text-sm"
      />

      <textarea
        placeholder={'Features, one per line'}
        value={form.features}
        onChange={(e) => update('features', e.target.value)}
        rows={2}
        className="w-full rounded-xl border border-blush-100 px-3 py-2 text-sm"
      />

      <textarea
        placeholder={'Purchase links, one per line as: Label | https://...'}
        value={form.purchaseLinks}
        onChange={(e) => update('purchaseLinks', e.target.value)}
        rows={2}
        className="w-full rounded-xl border border-blush-100 px-3 py-2 text-sm"
      />

      <textarea
        placeholder={'Image URLs, one per line'}
        value={form.images}
        onChange={(e) => update('images', e.target.value)}
        rows={2}
        className="w-full rounded-xl border border-blush-100 px-3 py-2 text-sm"
      />

      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-full bg-blush-500 px-5 py-2 text-sm font-heading text-white shadow-cute hover:bg-blush-600"
        >
          save gift
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-full border border-blush-200 px-5 py-2 text-sm text-[#8a7669]"
          >
            cancel
          </button>
        )}
      </div>
    </form>
  );
}
