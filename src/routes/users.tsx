import { createFileRoute } from '@tanstack/react-router'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { useState } from 'react'
import { Plus, Pencil, Trash2, X, ChevronLeft, ChevronRight, Loader2, AlertCircle, Check } from 'lucide-react'

export const Route = createFileRoute('/users')({
  component: UsersPage,
})

interface User {
  id: number
  name: string
  email: string
  phone: string
  website: string
  company: { name: string }
}

const PAGE_SIZE = 5
const QUERY_KEY = ['users-local']

// Seed from API once, then manage entirely in cache
async function seedUsers(): Promise<User[]> {
  const res = await fetch('https://jsonplaceholder.typicode.com/users')
  if (!res.ok) throw new Error('Failed to fetch users')
  return res.json()
}

function UsersPage() {
  const qc = useQueryClient()
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState<{ type: 'add' | 'edit'; user?: User } | null>(null)
  const [deleteId, setDeleteId] = useState<number | null>(null)
  const [toast, setToast] = useState<{ msg: string; type: 'success' | 'error' } | null>(null)
  const [nextId, setNextId] = useState(100)

  // staleTime: Infinity + gcTime: Infinity = never re-fetch, never evict
  const { data: allUsers = [], isLoading, isError, error } = useQuery<User[]>({
    queryKey: QUERY_KEY,
    queryFn: seedUsers,
    staleTime: Infinity,
    gcTime: Infinity,
  })

  const showToast = (msg: string, type: 'success' | 'error' = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 2500)
  }

  const totalPages = Math.max(1, Math.ceil(allUsers.length / PAGE_SIZE))
  const safePage = Math.min(page, totalPages)
  const pageUsers = allUsers.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)

  // All mutations update the cache directly — no re-fetch ever
  const handleAdd = (fields: Omit<User, 'id' | 'company'>) => {
    const newUser: User = { ...fields, id: nextId, company: { name: 'N/A' } }
    qc.setQueryData<User[]>(QUERY_KEY, (old = []) => [...old, newUser])
    setNextId((n) => n + 1)
    setModal(null)
    showToast('User added successfully')
  }

  const handleUpdate = (updated: User) => {
    qc.setQueryData<User[]>(QUERY_KEY, (old = []) =>
      old.map((u) => (u.id === updated.id ? updated : u))
    )
    setModal(null)
    showToast('User updated')
  }

  const handleDelete = (id: number) => {
    qc.setQueryData<User[]>(QUERY_KEY, (old = []) => old.filter((u) => u.id !== id))
    const remaining = allUsers.length - 1
    if ((safePage - 1) * PAGE_SIZE >= remaining && safePage > 1) setPage((p) => p - 1)
    setDeleteId(null)
    showToast('User deleted')
  }

  const s = {
    page: { padding: '2rem', maxWidth: 1100, margin: '0 auto' } as React.CSSProperties,
    header: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' } as React.CSSProperties,
    title: { fontFamily: 'Syne', fontSize: 26, fontWeight: 800, margin: 0, letterSpacing: '-0.5px' } as React.CSSProperties,
    addBtn: { display: 'flex', alignItems: 'center', gap: 7, padding: '0.55rem 1.1rem', background: 'var(--accent)', color: '#fff', border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 600, cursor: 'pointer', fontFamily: 'Syne' } as React.CSSProperties,
    table: { width: '100%', borderCollapse: 'collapse' as const, background: 'var(--surface)', borderRadius: 16, overflow: 'hidden', border: '1px solid var(--border)' },
    th: { padding: '0.85rem 1.1rem', textAlign: 'left' as const, fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase' as const, letterSpacing: '0.06em', background: 'var(--surface-2)', borderBottom: '1px solid var(--border)' },
    td: { padding: '0.85rem 1.1rem', fontSize: 14, borderBottom: '1px solid rgba(42,42,58,0.5)', color: 'var(--text)' },
    iconBtn: (color: string) => ({ background: 'none', border: 'none', cursor: 'pointer', color, padding: '0.3rem', borderRadius: 6, display: 'flex', alignItems: 'center', transition: 'background 0.15s' }) as React.CSSProperties,
    badge: { display: 'inline-block', padding: '2px 10px', borderRadius: 20, fontSize: 12, background: 'var(--accent-dim)', color: 'var(--accent-light)', border: '1px solid rgba(99,102,241,0.25)' } as React.CSSProperties,
    pagination: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '1.25rem' } as React.CSSProperties,
    pgBtn: (active: boolean, disabled?: boolean) => ({
      padding: '0.4rem 0.75rem', borderRadius: 8, border: '1px solid',
      borderColor: active ? 'var(--accent)' : 'var(--border)',
      background: active ? 'var(--accent)' : 'transparent',
      color: disabled ? 'var(--border)' : active ? '#fff' : 'var(--text-muted)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontSize: 13, minWidth: 36, fontFamily: 'DM Sans', opacity: disabled ? 0.5 : 1,
    }) as React.CSSProperties,
  }

  return (
    <div style={s.page}>
      {/* Toast */}
      {toast && (
        <div style={{
          position: 'fixed', bottom: 24, right: 24, zIndex: 999,
          background: 'var(--surface-2)', border: `1px solid ${toast.type === 'error' ? 'rgba(248,113,113,0.3)' : 'var(--border)'}`,
          borderRadius: 12, padding: '0.75rem 1.25rem',
          display: 'flex', alignItems: 'center', gap: 10,
          boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
          animation: 'slideUp 0.2s ease',
        }}>
          <style>{`@keyframes slideUp { from { transform: translateY(12px); opacity: 0; } to { transform: translateY(0); opacity: 1; } } @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          <Check size={15} color={toast.type === 'error' ? 'var(--error)' : 'var(--success)'} />
          <span style={{ fontSize: 14, color: 'var(--text)' }}>{toast.msg}</span>
        </div>
      )}

      <div style={s.header}>
        <div>
          <h1 style={s.title}>Users</h1>
          <p style={{ fontSize: 13, color: 'var(--text-muted)', margin: '0.2rem 0 0' }}>
            {allUsers.length} total records
          </p>
        </div>
        <button style={s.addBtn} onClick={() => setModal({ type: 'add' })}>
          <Plus size={16} /> Add User
        </button>
      </div>

      {isLoading && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '4rem', gap: 12, color: 'var(--text-muted)' }}>
          <Loader2 size={22} style={{ animation: 'spin 1s linear infinite' }} />
          Loading users...
        </div>
      )}

      {isError && (
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '1.25rem 1.5rem', background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.25)', borderRadius: 12, color: 'var(--error)' }}>
          <AlertCircle size={18} />
          <span>Error: {(error as Error).message}</span>
        </div>
      )}

      {!isLoading && !isError && (
        <>
          <div style={{ overflowX: 'auto' }}>
            <table style={s.table}>
              <thead>
                <tr>
                  <th style={s.th}>#</th>
                  <th style={s.th}>Name</th>
                  <th style={s.th}>Email</th>
                  <th style={s.th}>Phone</th>
                  <th style={s.th}>Company</th>
                  <th style={s.th}>Website</th>
                  <th style={{ ...s.th, textAlign: 'center' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageUsers.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ ...s.td, textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                      No users found. Add one above.
                    </td>
                  </tr>
                ) : pageUsers.map((user, i) => (
                  <tr key={user.id}>
                    <td style={{ ...s.td, color: 'var(--text-muted)', fontSize: 12 }}>{(safePage - 1) * PAGE_SIZE + i + 1}</td>
                    <td style={s.td}><span style={{ fontWeight: 500 }}>{user.name}</span></td>
                    <td style={{ ...s.td, color: 'var(--text-muted)' }}>{user.email}</td>
                    <td style={{ ...s.td, color: 'var(--text-muted)', fontSize: 13 }}>{user.phone}</td>
                    <td style={s.td}><span style={s.badge}>{user.company?.name ?? 'N/A'}</span></td>
                    <td style={{ ...s.td, color: 'var(--accent-light)', fontSize: 13 }}>{user.website}</td>
                    <td style={{ ...s.td, textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: 4, justifyContent: 'center' }}>
                        <button style={s.iconBtn('var(--accent-light)')} title="Edit" onClick={() => setModal({ type: 'edit', user })}>
                          <Pencil size={14} />
                        </button>
                        <button style={s.iconBtn('var(--error)')} title="Delete" onClick={() => setDeleteId(user.id)}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          <div style={s.pagination}>
            <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>
              {allUsers.length === 0
                ? 'No records'
                : `Showing ${(safePage - 1) * PAGE_SIZE + 1}–${Math.min(safePage * PAGE_SIZE, allUsers.length)} of ${allUsers.length}`}
            </span>
            <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
              <button
                style={{ ...s.pgBtn(false, safePage === 1), padding: '0.4rem 0.6rem' }}
                disabled={safePage === 1}
                onClick={() => setPage((p) => p - 1)}
              >
                <ChevronLeft size={15} />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
                <button key={p} style={s.pgBtn(p === safePage)} onClick={() => setPage(p)}>{p}</button>
              ))}
              <button
                style={{ ...s.pgBtn(false, safePage === totalPages), padding: '0.4rem 0.6rem' }}
                disabled={safePage === totalPages}
                onClick={() => setPage((p) => p + 1)}
              >
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Add / Edit Modal */}
      {modal && (
        <UserModal
          type={modal.type}
          user={modal.user}
          onClose={() => setModal(null)}
          onAdd={handleAdd}
          onUpdate={handleUpdate}
        />
      )}

      {/* Delete Confirm */}
      {deleteId !== null && (
        <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200 }}>
          <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 16, padding: '2rem', maxWidth: 360, width: '90%', textAlign: 'center' }}>
            <div style={{ width: 48, height: 48, background: 'rgba(248,113,113,0.1)', borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
              <Trash2 size={22} color="var(--error)" />
            </div>
            <h3 style={{ fontFamily: 'Syne', margin: '0 0 0.5rem', fontSize: 18 }}>Delete User?</h3>
            <p style={{ color: 'var(--text-muted)', fontSize: 14, margin: '0 0 1.5rem' }}>This action cannot be undone.</p>
            <div style={{ display: 'flex', gap: 10 }}>
              <button
                style={{ flex: 1, padding: '0.65rem', background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', cursor: 'pointer', fontFamily: 'DM Sans', fontSize: 14 }}
                onClick={() => setDeleteId(null)}
              >
                Cancel
              </button>
              <button
                style={{ flex: 1, padding: '0.65rem', background: 'var(--error)', border: 'none', borderRadius: 10, color: '#fff', cursor: 'pointer', fontFamily: 'Syne', fontWeight: 600, fontSize: 14 }}
                onClick={() => handleDelete(deleteId!)}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── Modal ────────────────────────────────────────────────────────────────────

interface UserModalProps {
  type: 'add' | 'edit'
  user?: User
  onClose: () => void
  onAdd: (u: Omit<User, 'id' | 'company'>) => void
  onUpdate: (u: User) => void
}

function UserModal({ type, user, onClose, onAdd, onUpdate }: UserModalProps) {
  const [form, setForm] = useState({
    name: user?.name ?? '',
    email: user?.email ?? '',
    phone: user?.phone ?? '',
    website: user?.website ?? '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validators: Record<string, (v: string) => string> = {
    name: (v) => v.trim().length < 2 ? 'Name must be at least 2 characters' : '',
    email: (v) => !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? 'Valid email required' : '',
    phone: (v) => v.trim().length < 5 ? 'Phone is required' : '',
    website: (v) => v.trim().length < 3 ? 'Website is required' : '',
  }

  const handleChange = (k: keyof typeof form, v: string) => {
    setForm((f) => ({ ...f, [k]: v }))
    // clear error on change
    if (errors[k]) setErrors((e) => ({ ...e, [k]: '' }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs: Record<string, string> = {}
    for (const k of Object.keys(validators)) {
      const msg = validators[k](form[k as keyof typeof form])
      if (msg) errs[k] = msg
    }
    if (Object.keys(errs).length) { setErrors(errs); return }
    if (type === 'add') onAdd(form)
    else onUpdate({ ...user!, ...form })
  }

  const inputStyle = (k: string) => ({
    width: '100%', background: 'var(--surface-2)',
    border: `1px solid ${errors[k] ? 'var(--error)' : 'var(--border)'}`,
    borderRadius: 10, padding: '0.65rem 0.9rem', color: 'var(--text)',
    fontSize: 14, outline: 'none', fontFamily: 'DM Sans',
    transition: 'border-color 0.15s',
  } as React.CSSProperties)

  const fields = ['name', 'email', 'phone', 'website'] as const

  return (
    <div style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.65)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 200, padding: '1rem' }}>
      <div style={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 20, padding: '2rem', width: '100%', maxWidth: 440, maxHeight: '90vh', overflowY: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.5rem' }}>
          <h3 style={{ fontFamily: 'Syne', margin: 0, fontSize: 20, fontWeight: 700 }}>
            {type === 'add' ? 'Add User' : 'Edit User'}
          </h3>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex' }}>
            <X size={18} />
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          {fields.map((k) => (
            <div key={k} style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: 11, fontWeight: 600, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>
                {k.charAt(0).toUpperCase() + k.slice(1)}
              </label>
              <input
                style={inputStyle(k)}
                value={form[k]}
                placeholder={k}
                onChange={(e) => handleChange(k, e.target.value)}
              />
              {errors[k] && <div style={{ fontSize: 12, color: 'var(--error)', marginTop: 4 }}>{errors[k]}</div>}
            </div>
          ))}
          <div style={{ display: 'flex', gap: 10, marginTop: '1.5rem' }}>
            <button type="button" onClick={onClose} style={{ flex: 1, padding: '0.65rem', background: 'var(--surface-2)', border: '1px solid var(--border)', borderRadius: 10, color: 'var(--text)', cursor: 'pointer', fontFamily: 'DM Sans', fontSize: 14 }}>
              Cancel
            </button>
            <button type="submit" style={{ flex: 2, padding: '0.65rem', background: 'var(--accent)', border: 'none', borderRadius: 10, color: '#fff', cursor: 'pointer', fontFamily: 'Syne', fontWeight: 600, fontSize: 14 }}>
              {type === 'add' ? 'Add User' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
