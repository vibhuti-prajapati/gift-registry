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
  images: '', // newline-separated URLs
};

const EMPTY_LINK = { label: '', url: '' };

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
    };
  });

  const [purchaseLinks, setPurchaseLinks] = useState(() => {
    if (initialGift?.purchaseLinks?.length) return initialGift.purchaseLinks;
    return [{ ...EMPTY_LINK }];
  });

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function updateLink(index, field, value) {
    setPurchaseLinks((prev) =>
      prev.map((link, i) => (i === index ? { ...link, [field]: value } : link))
    );
  }

  function addLink() {
    setPurchaseLinks((prev) => [...prev, { ...EMPTY_LINK }]);
  }

  function removeLink(index) {
    setPurchaseLinks((prev) => prev.filter((_, i) => i !== index));
  }

  function handleSubmit(e) {
    e.preventDefault();

    const cleanedLinks = purchaseLinks
      .map((link) => ({ label: link.label.trim(), url: link.url.trim() }))
      .filter((link) => link.url) // drop empty rows
      .map((link) => ({ label: link.label || 'buy', url: link.url }));

    onSubmit({
      title: form.title,
      price: Number(form.price) || 0,
      category: form.category,
      priority: Number(form.priority) || 10,
      reason: form.reason,
      description: form.description,
      features: parseLines(form.features),
      images: parseLines(form.images),
      purchaseLinks: cleanedLinks,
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

      {/* Purchase links: each is a labeled link (e.g. "Amazon" -> a URL),
          shown as its own row so no one has to remember a "Label | URL"
          text convention. */}
      <div>
        <p className="mb-2 text-xs font-medium text-[#8a7669]">Purchase links</p>
        <div className="space-y-2">
          {purchaseLinks.map((link, i) => (
            <div key={i} className="flex gap-2">
              <input
                placeholder="Label (e.g. Amazon)"
                value={link.label}
                onChange={(e) => updateLink(i, 'label', e.target.value)}
                className="w-32 flex-shrink-0 rounded-xl border border-blush-100 px-3 py-2 text-sm"
              />
              <input
                placeholder="https://..."
                value={link.url}
                onChange={(e) => updateLink(i, 'url', e.target.value)}
                className="flex-1 rounded-xl border border-blush-100 px-3 py-2 text-sm"
              />
              {purchaseLinks.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeLink(i)}
                  aria-label="remove link"
                  className="rounded-xl border border-blush-100 px-3 text-sm text-[#a08d80] hover:text-blush-500"
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addLink}
          className="mt-2 rounded-full border border-blush-200 px-3 py-1.5 text-xs text-blush-500 hover:bg-blush-50"
        >
          + add another link
        </button>
      </div>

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
