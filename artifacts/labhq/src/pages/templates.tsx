import React, { useState } from 'react';
import { DEFAULT_CHECKLIST, ChecklistItem } from '@/data/clients';
import { MoreVertical, Plus, RotateCcw, GripVertical, Trash2 } from 'lucide-react';

// ─── Snapshot templates ───────────────────────────────────────────────────────

interface SnapshotTemplate {
  id: string;
  name: string;
  version: string;
  updatedAt: string;
  active: boolean;
}

const INITIAL_SNAPSHOTS: SnapshotTemplate[] = [
  { id: 's1', name: 'Lab HQ v1', version: 'v1.4', updatedAt: 'Jul 6, 2026', active: true },
];

// ─── Main page ────────────────────────────────────────────────────────────────

export default function TemplatesPage() {
  // Checklist state — strip `checked` field for template editing
  const [items, setItems] = useState<ChecklistItem[]>(
    DEFAULT_CHECKLIST.map((i) => ({ ...i, checked: false }))
  );
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingText, setEditingText] = useState('');
  const [dragId, setDragId] = useState<string | null>(null);
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const [snapshots, setSnapshots] = useState<SnapshotTemplate[]>(INITIAL_SNAPSHOTS);
  const [snapshotMenuId, setSnapshotMenuId] = useState<string | null>(null);
  const [renamingId, setRenamingId] = useState<string | null>(null);
  const [renamingText, setRenamingText] = useState('');

  // ── Checklist helpers ──────────────────────────────────────────────────────

  const startEdit = (item: ChecklistItem) => {
    setEditingId(item.id);
    setEditingText(item.text);
  };

  const commitEdit = () => {
    if (!editingId) return;
    const trimmed = editingText.trim();
    if (trimmed) {
      setItems((prev) => prev.map((i) => i.id === editingId ? { ...i, text: trimmed } : i));
    }
    setEditingId(null);
  };

  const deleteItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const toggleOwner = (id: string) => {
    setItems((prev) =>
      prev.map((i) => i.id === id ? { ...i, owner: i.owner === 'You' ? 'Client' : 'You' } : i)
    );
  };

  const addItem = () => {
    const newId = `c${Date.now()}`;
    const newItem: ChecklistItem = { id: newId, group: 'Go live', text: 'New item', owner: 'You', checked: false };
    setItems((prev) => [...prev, newItem]);
    setTimeout(() => startEdit(newItem), 50);
  };

  const restoreDefault = () => {
    setItems(DEFAULT_CHECKLIST.map((i) => ({ ...i, checked: false })));
  };

  // ── Drag-and-drop ──────────────────────────────────────────────────────────

  const handleDragStart = (id: string) => setDragId(id);
  const handleDragOver = (e: React.DragEvent, id: string) => {
    e.preventDefault();
    setDragOverId(id);
  };
  const handleDrop = (targetId: string) => {
    if (!dragId || dragId === targetId) { setDragId(null); setDragOverId(null); return; }
    const from = items.findIndex((i) => i.id === dragId);
    const to   = items.findIndex((i) => i.id === targetId);
    const targetGroup = items[to].group; // follow the target item's group on cross-group drops
    const next = [...items];
    const [moved] = next.splice(from, 1);
    moved.group = targetGroup;
    next.splice(to, 0, moved);
    setItems(next);
    setDragId(null);
    setDragOverId(null);
  };

  const groups = Array.from(new Set(items.map((i) => i.group)));

  // ── Snapshot helpers ───────────────────────────────────────────────────────

  const renameSnapshot = (id: string, name: string) => {
    setSnapshots((prev) => prev.map((s) => s.id === id ? { ...s, name } : s));
  };

  const setActive = (id: string) => {
    setSnapshots((prev) => prev.map((s) => ({ ...s, active: s.id === id })));
    setSnapshotMenuId(null);
  };

  return (
    <>
      <div className="mb-8">
        <h1 className="text-[20px] font-semibold text-[#111827] leading-tight">Templates</h1>
        <p className="text-[13px] text-[#6B6980] mt-1">Manage your go-live checklist and snapshot templates.</p>
      </div>

      {/* ── Section 1: Go-live checklist ─────────────────────────────────── */}
      <div className="mb-12">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-[15px] font-semibold text-[#111827]">Go-live checklist</h2>
            <p className="text-[13px] text-[#6B6980] mt-0.5">
              Applied to every new client. Drag to reorder.
            </p>
          </div>
        </div>

        {/* Checklist rows */}
        <div className="border border-[#E8E8EF] rounded-[8px] overflow-hidden">
          {groups.map((group) => (
            <div key={group}>
              <div className="px-4 py-2 bg-[#F9FAFB] border-b border-[#E8E8EF]">
                <span className="text-[11px] font-medium text-[#9CA3AF] uppercase tracking-wide">
                  {group}
                </span>
              </div>
              {items
                .filter((i) => i.group === group)
                .map((item) => (
                  <div
                    key={item.id}
                    draggable
                    onDragStart={() => handleDragStart(item.id)}
                    onDragOver={(e) => handleDragOver(e, item.id)}
                    onDrop={() => handleDrop(item.id)}
                    onDragEnd={() => { setDragId(null); setDragOverId(null); }}
                    className={`flex items-center gap-3 px-4 h-[44px] border-b border-[#E8E8EF] last:border-b-0 group transition-colors ${
                      dragOverId === item.id ? 'bg-[#F1EDFB]' : 'bg-white hover:bg-[#FAFAFA]'
                    }`}
                  >
                    {/* Drag handle */}
                    <div className="text-[#D1D5DB] cursor-grab group-hover:text-[#9CA3AF] transition-colors">
                      <GripVertical size={14} />
                    </div>

                    {/* Text — click to edit */}
                    <div className="flex-1 min-w-0">
                      {editingId === item.id ? (
                        <input
                          autoFocus
                          value={editingText}
                          onChange={(e) => setEditingText(e.target.value)}
                          onBlur={commitEdit}
                          onKeyDown={(e) => { if (e.key === 'Enter') commitEdit(); if (e.key === 'Escape') setEditingId(null); }}
                          className="w-full text-[13px] text-[#111827] bg-transparent outline-none border-b border-[#7C4DFF]"
                        />
                      ) : (
                        <span
                          className="text-[13px] text-[#111827] cursor-text select-none"
                          onDoubleClick={() => startEdit(item)}
                          title="Double-click to rename"
                        >
                          {item.text}
                        </span>
                      )}
                    </div>

                    {/* Owner toggle */}
                    <button
                      onClick={() => toggleOwner(item.id)}
                      className={`text-[11px] px-1.5 py-0.5 rounded-[4px] font-medium transition-colors ${
                        item.owner === 'You'
                          ? 'bg-[#EDE9FE] text-[#7C4DFF] hover:bg-[#DDD6FE]'
                          : 'bg-[#FEF3C7] text-[#B45309] hover:bg-[#FDE68A]'
                      }`}
                    >
                      {item.owner}
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="text-[#D1D5DB] hover:text-[#EF4444] transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
            </div>
          ))}
        </div>

        {/* Footer actions */}
        <div className="flex items-center justify-between mt-3">
          <button
            onClick={addItem}
            className="flex items-center gap-1.5 text-[13px] text-[#6B6980] hover:text-[#111827] transition-colors"
          >
            <Plus size={14} />
            Add item
          </button>
          <button
            onClick={restoreDefault}
            className="flex items-center gap-1.5 text-[13px] text-[#6B6980] hover:text-[#111827] transition-colors"
          >
            <RotateCcw size={12} />
            Restore defaults
          </button>
        </div>
      </div>

      {/* ── Section 2: Snapshot templates ────────────────────────────────── */}
      <div>
        <div className="mb-4">
          <h2 className="text-[15px] font-semibold text-[#111827]">Snapshot templates</h2>
          <p className="text-[13px] text-[#6B6980] mt-0.5">
            GoHighLevel snapshots imported for new clients.
          </p>
        </div>

        <div className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-4">
          {snapshots.map((s) => (
            <div
              key={s.id}
              className="border border-[#E8E8EF] rounded-[8px] p-4 bg-white relative"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-2 flex-wrap">
                  {renamingId === s.id ? (
                    <input
                      autoFocus
                      value={renamingText}
                      onChange={(e) => setRenamingText(e.target.value)}
                      onBlur={() => { renameSnapshot(s.id, renamingText.trim() || s.name); setRenamingId(null); }}
                      onKeyDown={(e) => { if (e.key === 'Enter') { renameSnapshot(s.id, renamingText.trim() || s.name); setRenamingId(null); } }}
                      className="text-[14px] font-semibold text-[#111827] bg-transparent outline-none border-b border-[#7C4DFF] w-full"
                    />
                  ) : (
                    <span className="text-[14px] font-semibold text-[#111827]">{s.name}</span>
                  )}
                  {s.active && (
                    <span className="text-[11px] font-medium text-[#16A34A] bg-[#F0FDF4] px-1.5 py-0.5 rounded-[4px]">
                      Active
                    </span>
                  )}
                </div>
                <div className="relative ml-2">
                  <button
                    onClick={(e) => { e.stopPropagation(); setSnapshotMenuId(snapshotMenuId === s.id ? null : s.id); }}
                    className="w-[24px] h-[24px] flex items-center justify-center text-[#9E9CB0] hover:text-[#374151] hover:bg-[#F4F4F8] rounded-[4px] transition-colors"
                  >
                    <MoreVertical size={14} />
                  </button>
                  {snapshotMenuId === s.id && (
                    <div className="absolute right-0 top-full mt-1 w-[140px] bg-white border border-[#E8E8EF] rounded-[6px] shadow-lg py-1 z-20">
                      <button
                        onClick={() => { setRenamingText(s.name); setRenamingId(s.id); setSnapshotMenuId(null); }}
                        className="w-full text-left px-3 py-1.5 text-[13px] text-[#374151] hover:bg-[#F4F4F8]"
                      >
                        Rename
                      </button>
                      {!s.active && (
                        <button
                          onClick={() => setActive(s.id)}
                          className="w-full text-left px-3 py-1.5 text-[13px] text-[#374151] hover:bg-[#F4F4F8]"
                        >
                          Set active
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-3 text-[12px] text-[#9CA3AF]">
                <span className="bg-[#F4F4F8] px-1.5 py-0.5 rounded-[3px] font-mono">{s.version}</span>
                <span>Updated {s.updatedAt}</span>
              </div>
            </div>
          ))}

          {/* Add template card */}
          <button className="border border-dashed border-[#D1D5DB] rounded-[8px] p-4 flex flex-col items-center justify-center gap-2 text-[#9CA3AF] hover:border-[#7C4DFF] hover:text-[#7C4DFF] transition-colors min-h-[96px]">
            <Plus size={18} />
            <span className="text-[13px] font-medium">Add template</span>
          </button>
        </div>
      </div>
    </>
  );
}
