import { useState } from "react";

// ─── UTILS ────────────────────────────────────────────────────────────────────
function formatRupiah(n) {
  if (n == null || n === "—") return "—";
  return "Rp " + Number(n).toLocaleString("id-ID");
}

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function Avatar({ initials, size = 56, color = "#5591c2" }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: `linear-gradient(135deg, ${color}, ${color}aa)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      color: "white", fontWeight: 700, fontSize: size * 0.34,
      fontFamily: "'Poppins', sans-serif", flexShrink: 0,
      boxShadow: `0 4px 14px ${color}55`,
    }}>
      {initials || "?"}
    </div>
  );
}

function SkeletonLine({ width = "100%", height = 14, mb = 0 }) {
  return (
    <div style={{
      width, height,
      borderRadius: 8,
      background: "#e8f0f8",
      marginBottom: mb,
      animation: "shimmer 1.8s ease-in-out infinite",
    }} />
  );
}

function StatCard({ icon, label, sub, value, accentColor }) {
  return (
    <div style={{
      flex: "1 1 150px", minWidth: 140,
      background: "white",
      border: "1.5px solid #dce9f5",
      borderRadius: 16,
      padding: "18px 20px",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", top: -12, right: -12,
        width: 64, height: 64, borderRadius: "50%",
        background: `${accentColor}12`,
      }} />
      <div style={{ fontSize: 26, marginBottom: 8 }}>{icon}</div>
      <div style={{
        fontSize: 22, fontWeight: 800, color: accentColor,
        fontFamily: "'Poppins', sans-serif",
      }}>
        {value ?? "—"}
      </div>
      <div style={{ fontSize: 12, color: "#4a6b85", fontWeight: 600, fontFamily: "'Poppins', sans-serif" }}>
        {label}
      </div>
      {sub && (
        <div style={{ fontSize: 11, color: "#8aa6be", marginTop: 2, fontFamily: "'Poppins', sans-serif" }}>
          {sub}
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    active:        { label: "Dipinjam",     bg: "#e8f4fd", color: "#5591c2" },
    overdue:       { label: "Terlambat",    bg: "#fdecea", color: "#e04b4b" },
    returned:      { label: "Dikembalikan", bg: "#eafaf1", color: "#3dba7e" },
    returned_late: { label: "Terlambat",    bg: "#fff3e0", color: "#e07b28" },
  };
  const s = map[status] || map.active;
  return (
    <span style={{
      background: s.bg, color: s.color,
      fontSize: 11, fontWeight: 700, padding: "3px 10px",
      borderRadius: 50, fontFamily: "'Poppins', sans-serif",
    }}>
      {s.label}
    </span>
  );
}

// Kartu buku aktif — menerima prop `loan` dari DB
// loan: { id, title, author, cover, color, borrowDate, dueDate, status, fine }
function LoanCard({ loan }) {
  const today = new Date();
  const due   = new Date(loan.dueDate);
  const borrow = new Date(loan.borrowDate);
  const durationDays = Math.max(1, Math.round((due - borrow) / 86400000));
  const daysLeft     = Math.ceil((due - today) / 86400000);
  const progress     = Math.max(0, Math.min(100, ((durationDays - Math.max(0, daysLeft)) / durationDays) * 100));

  const isOverdue = loan.status === "overdue" || daysLeft < 0;

  return (
    <div style={{
      background: "white",
      border: isOverdue ? "1.5px solid #fca5a5" : "1.5px solid #dce9f5",
      borderRadius: 16, padding: "18px 20px",
      display: "flex", gap: 14, alignItems: "flex-start",
    }}>
      <div style={{
        width: 52, height: 68, borderRadius: 10, flexShrink: 0,
        background: `linear-gradient(160deg, ${loan.color || "#5591c2"}22, ${loan.color || "#5591c2"}44)`,
        border: `1.5px solid ${loan.color || "#5591c2"}44`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 26,
      }}>
        {loan.cover || "📖"}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: "#2d4a62", fontFamily: "'Poppins', sans-serif" }}>
              {loan.title}
            </div>
            <div style={{ fontSize: 12, color: "#8aa6be", fontFamily: "'Poppins', sans-serif" }}>
              {loan.author}
            </div>
          </div>
          <StatusBadge status={loan.status} />
        </div>

        <div style={{ margin: "10px 0 6px" }}>
          <div style={{ height: 5, background: "#f0f5fa", borderRadius: 10, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 10,
              width: `${progress}%`,
              background: isOverdue
                ? "linear-gradient(90deg, #f97316, #ef4444)"
                : `linear-gradient(90deg, ${loan.color || "#5591c2"}99, ${loan.color || "#5591c2"})`,
              transition: "width 0.8s ease",
            }} />
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 11, color: "#8aa6be", fontFamily: "'Poppins', sans-serif" }}>
          <span>📅 Pinjam: {new Date(loan.borrowDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
          <span>⏰ Jatuh tempo: {new Date(loan.dueDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}</span>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 8 }}>
          <span style={{ fontSize: 12, fontWeight: 600, color: isOverdue ? "#ef4444" : "#5591c2", fontFamily: "'Poppins', sans-serif" }}>
            {isOverdue
              ? `⚠️ Terlambat ${Math.abs(daysLeft)} hari`
              : `${daysLeft} hari tersisa`}
          </span>
          {loan.fine > 0 && (
            <span style={{
              background: "#fdecea", color: "#e04b4b",
              fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 50,
              fontFamily: "'Poppins', sans-serif",
            }}>
              Denda: {formatRupiah(loan.fine)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

// Baris riwayat buku — menerima prop `item` dari DB
// item: { id, title, author, cover, color, borrowDate, dueDate, returnDate, status, fine, rating }
function HistoryRow({ item }) {
  const duration = Math.round((new Date(item.dueDate) - new Date(item.borrowDate)) / 86400000);
  const stars = "★".repeat(item.rating || 0) + "☆".repeat(5 - (item.rating || 0));
  return (
    <div style={{
      display: "flex", gap: 14, alignItems: "center",
      padding: "14px 0", borderBottom: "1px solid #f0f5fa",
    }}>
      <div style={{
        width: 42, height: 54, borderRadius: 8, flexShrink: 0,
        background: `${item.color || "#5591c2"}22`,
        border: `1px solid ${item.color || "#5591c2"}33`,
        display: "flex", alignItems: "center", justifyContent: "center",
        fontSize: 20,
      }}>
        {item.cover || "📖"}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 13, color: "#2d4a62", fontFamily: "'Poppins', sans-serif" }}>
          {item.title}
        </div>
        <div style={{ fontSize: 11, color: "#8aa6be", fontFamily: "'Poppins', sans-serif" }}>
          {item.author} · {duration} hari peminjaman
        </div>
        <div style={{ fontSize: 11, color: "#f5a623", marginTop: 2 }}>{stars}</div>
      </div>
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <StatusBadge status={item.status} />
        <div style={{ fontSize: 11, color: "#8aa6be", marginTop: 4, fontFamily: "'Poppins', sans-serif" }}>
          Kembali: {item.returnDate ? new Date(item.returnDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : "—"}
        </div>
        {item.fine > 0
          ? <div style={{ fontSize: 11, color: "#e07b28", fontWeight: 700, marginTop: 2, fontFamily: "'Poppins', sans-serif" }}>
              Denda: {formatRupiah(item.fine)}
            </div>
          : <div style={{ fontSize: 11, color: "#3dba7e", fontWeight: 700, marginTop: 2, fontFamily: "'Poppins', sans-serif" }}>
              ✓ Tidak ada denda
            </div>
        }
      </div>
    </div>
  );
}

// ─── EMPTY STATE ──────────────────────────────────────────────────────────────
function EmptyState({ icon, title, desc }) {
  return (
    <div style={{ textAlign: "center", padding: "44px 20px" }}>
      <div style={{ fontSize: 44, marginBottom: 14 }}>{icon}</div>
      <div style={{ fontWeight: 700, fontSize: 14, color: "#2d4a62", marginBottom: 6, fontFamily: "'Poppins', sans-serif" }}>
        {title}
      </div>
      <div style={{ fontSize: 12, color: "#8aa6be", lineHeight: 1.7, fontFamily: "'Poppins', sans-serif" }}>
        {desc}
      </div>
    </div>
  );
}

// ─── MAIN DASHBOARD ───────────────────────────────────────────────────────────
//
// Props (semua dari DB setelah user login):
//
//   user: {
//     name: string,
//     nim: string,
//     email: string,
//     avatar: string,       // inisial 2 huruf, mis. "NR"
//     memberSince: string,  // mis. "Januari 2021"
//     totalBorrowed: number,
//   }
//
//   activeLoans: Array<{
//     id, title, author, cover, color,
//     borrowDate, dueDate, status, fine
//   }>
//
//   history: Array<{
//     id, title, author, cover, color,
//     borrowDate, dueDate, returnDate, status, fine, rating
//   }>
//
// Jika props tidak diberikan (belum ada data), dashboard tampil dalam mode empty.
//
// Contoh pemakaian:
//   <PerpusDashboard
//     user={currentUser}
//     activeLoans={fetchedLoans}
//     history={fetchedHistory}
//   />

export default function PerpusDashboard({ user, activeLoans = [], history = [] }) {
  const [tab, setTab] = useState("overview");

  const totalFine = [...activeLoans, ...history].reduce((s, l) => s + (l.fine || 0), 0);
  const overdueCount = activeLoans.filter(l => l.status === "overdue").length;

  const tabs = [
    { id: "overview", label: "Overview",   icon: "🏠" },
    { id: "loans",    label: "Peminjaman", icon: "📚" },
    { id: "history",  label: "History",    icon: "🕐" },
    { id: "fines",    label: "Denda",      icon: "💳" },
  ];

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #ffe0f0 0%, #5591c2 100%)",
      padding: "24px 16px",
      fontFamily: "'Poppins', sans-serif",
    }}>
      <style>{`
        @keyframes shimmer {
          0%,100% { opacity: 1; }
          50%      { opacity: 0.45; }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{ maxWidth: 860, margin: "0 auto", animation: "fade-in-up 0.45s ease both" }}>

        {/* ── PROFILE CARD ── */}
        <div style={{
          background: "rgba(255,255,255,0.96)",
          borderRadius: 24, padding: "24px 28px",
          boxShadow: "0 12px 40px rgba(85,145,194,0.18)",
          marginBottom: 16,
          display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap",
        }}>
          {user
            ? <Avatar initials={user.avatar} />
            : <div style={{
                width: 56, height: 56, borderRadius: "50%", flexShrink: 0,
                background: "#e8f0f8", animation: "shimmer 1.8s ease-in-out infinite",
              }} />
          }
          <div style={{ flex: 1, minWidth: 180 }}>
            {user
              ? <>
                  <div style={{ fontWeight: 800, fontSize: 18, color: "#2d4a62", fontFamily: "'Poppins', sans-serif" }}>
                    {user.name}
                  </div>
                  <div style={{ fontSize: 12, color: "#8aa6be", marginTop: 2, fontFamily: "'Poppins', sans-serif" }}>
                    {user.nim} · {user.email}
                  </div>
                  <div style={{ fontSize: 11, color: "#b0c8db", marginTop: 2, fontFamily: "'Poppins', sans-serif" }}>
                    🎓 Anggota sejak {user.memberSince}
                  </div>
                </>
              : <>
                  <SkeletonLine width="55%" height={16} mb={8} />
                  <SkeletonLine width="75%" height={12} mb={6} />
                  <SkeletonLine width="40%" height={11} />
                </>
            }
          </div>
          {totalFine > 0 && (
            <div style={{
              background: "#fdecea", borderRadius: 14,
              padding: "10px 18px", textAlign: "center",
            }}>
              <div style={{ fontSize: 11, color: "#e04b4b", fontWeight: 600, fontFamily: "'Poppins', sans-serif" }}>
                Total Denda
              </div>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#e04b4b", fontFamily: "'Poppins', sans-serif" }}>
                {formatRupiah(totalFine)}
              </div>
            </div>
          )}
        </div>

        {/* ── STAT CARDS ── */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
          <StatCard icon="📖" label="Total Dipinjam"   sub="Sepanjang waktu"       value={user?.totalBorrowed ?? "—"} accentColor="#5591c2" />
          <StatCard icon="📚" label="Sedang Dipinjam"  sub="Aktif sekarang"        value={activeLoans.length || "—"} accentColor="#a86ee7" />
          <StatCard icon="⚠️" label="Buku Terlambat"   sub="Perlu dikembalikan"    value={overdueCount || "—"}        accentColor="#e04b4b" />
          <StatCard icon="💰" label="Total Denda"       sub="Belum dibayar"         value={totalFine ? formatRupiah(totalFine) : "—"} accentColor="#e07b28" />
        </div>

        {/* ── TABS ── */}
        <div style={{
          background: "rgba(255,255,255,0.72)",
          borderRadius: 14, padding: 5,
          display: "flex", gap: 4, marginBottom: 16,
          backdropFilter: "blur(8px)",
        }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1, border: tab === t.id ? "1.5px solid #dce9f5" : "1.5px solid transparent",
              borderRadius: 10, padding: "10px 0",
              fontSize: 13, fontWeight: 700, cursor: "pointer",
              fontFamily: "'Poppins', sans-serif",
              transition: "all 0.2s ease",
              background: tab === t.id ? "white" : "transparent",
              color: tab === t.id ? "#5591c2" : "#8aa6be",
              boxShadow: tab === t.id ? "0 4px 14px rgba(85,145,194,0.15)" : "none",
            }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* ── TAB CONTENT ── */}
        <div style={{
          background: "rgba(255,255,255,0.96)",
          borderRadius: 24, padding: "26px 28px",
          boxShadow: "0 8px 30px rgba(85,145,194,0.12)",
        }}>

          {/* OVERVIEW */}
          {tab === "overview" && (
            <div>
              <h3 style={{ color: "#2d4a62", marginBottom: 16, fontSize: 15, fontWeight: 800, fontFamily: "'Poppins', sans-serif" }}>
                📌 Peminjaman Aktif
              </h3>
              {activeLoans.length === 0
                ? <EmptyState
                    icon="📭"
                    title="Belum ada peminjaman aktif"
                    desc={"Peminjaman aktif akan muncul di sini\nsetelah anggota meminjam buku dari perpustakaan."}
                  />
                : <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                    {activeLoans.map(l => <LoanCard key={l.id} loan={l} />)}
                  </div>
              }

              <div style={{ borderTop: "1.5px solid #f0f5fa", margin: "22px 0 18px" }} />

              <h3 style={{ color: "#2d4a62", marginBottom: 16, fontSize: 15, fontWeight: 800, fontFamily: "'Poppins', sans-serif" }}>
                🕐 Riwayat Terbaru
              </h3>
              {history.length === 0
                ? <EmptyState
                    icon="🕐"
                    title="Riwayat belum ada"
                    desc={"Riwayat peminjaman akan tercatat otomatis\nsetelah buku dikembalikan."}
                  />
                : <>
                    {history.slice(0, 3).map(h => <HistoryRow key={h.id} item={h} />)}
                    <button
                      onClick={() => setTab("history")}
                      style={{
                        marginTop: 14, background: "none",
                        border: "1.5px solid #dce9f5", borderRadius: 50,
                        padding: "8px 22px", color: "#5591c2",
                        fontSize: 13, fontWeight: 600, cursor: "pointer",
                        fontFamily: "'Poppins', sans-serif",
                      }}>
                      Lihat semua riwayat →
                    </button>
                  </>
              }
            </div>
          )}

          {/* LOANS */}
          {tab === "loans" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h3 style={{ color: "#2d4a62", fontSize: 15, fontWeight: 800, fontFamily: "'Poppins', sans-serif" }}>
                  📚 Peminjaman Aktif ({activeLoans.length})
                </h3>
                <span style={{
                  background: "#e8f4fd", color: "#5591c2",
                  fontSize: 12, fontWeight: 700, padding: "4px 14px", borderRadius: 50,
                  fontFamily: "'Poppins', sans-serif",
                }}>
                  Maks. 3 buku
                </span>
              </div>

              {activeLoans.length === 0
                ? <EmptyState
                    icon="📭"
                    title="Tidak ada peminjaman aktif"
                    desc={"Data peminjaman akan ditarik dari database\nsetelah anggota login dan meminjam buku."}
                  />
                : <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                    {activeLoans.map(l => <LoanCard key={l.id} loan={l} />)}
                  </div>
              }

              <div style={{
                marginTop: 22, background: "#f4f8fc",
                borderRadius: 16, padding: "16px 20px",
                border: "1px dashed #b0c8db",
              }}>
                <div style={{ fontWeight: 700, color: "#4a6b85", fontSize: 13, marginBottom: 10, fontFamily: "'Poppins', sans-serif" }}>
                  📋 Aturan Peminjaman
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {[
                    ["⏱️ Rentang peminjaman", "14 hari"],
                    ["🔄 Maks. perpanjang",    "1× (7 hari)"],
                    ["📚 Batas buku",           "3 buku sekaligus"],
                    ["💸 Denda keterlambatan", "Rp 1.500/hari"],
                  ].map(([k, v]) => (
                    <div key={k} style={{
                      display: "flex", justifyContent: "space-between", alignItems: "center",
                      background: "white", borderRadius: 10, padding: "8px 14px",
                    }}>
                      <span style={{ fontSize: 11, color: "#8aa6be", fontFamily: "'Poppins', sans-serif" }}>{k}</span>
                      <span style={{ fontSize: 12, fontWeight: 700, color: "#4a6b85", fontFamily: "'Poppins', sans-serif" }}>{v}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* HISTORY */}
          {tab === "history" && (
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
                <h3 style={{ color: "#2d4a62", fontSize: 15, fontWeight: 800, fontFamily: "'Poppins', sans-serif" }}>
                  🕐 Riwayat Buku ({history.length})
                </h3>
                <span style={{
                  background: "#eafaf1", color: "#3dba7e",
                  fontSize: 12, fontWeight: 700, padding: "4px 14px", borderRadius: 50,
                  fontFamily: "'Poppins', sans-serif",
                }}>
                  Total: {user?.totalBorrowed ?? "—"} buku
                </span>
              </div>

              {history.length === 0
                ? <EmptyState
                    icon="🕐"
                    title="Riwayat belum ada"
                    desc={"Semua buku yang pernah dipinjam dan dikembalikan\nakan tercatat di sini secara otomatis."}
                  />
                : history.map(h => <HistoryRow key={h.id} item={h} />)
              }
            </div>
          )}

          {/* FINES */}
          {tab === "fines" && (
            <div>
              <h3 style={{ color: "#2d4a62", fontSize: 15, fontWeight: 800, marginBottom: 20, fontFamily: "'Poppins', sans-serif" }}>
                💳 Rincian Denda
              </h3>

              <div style={{ display: "flex", gap: 10, marginBottom: 22, flexWrap: "wrap" }}>
                {[
                  { label: "Denda Aktif",      value: activeLoans.reduce((s, l) => s + (l.fine || 0), 0), color: "#e04b4b", bg: "#fdecea" },
                  { label: "Denda Historis",   value: history.reduce((s, l) => s + (l.fine || 0), 0),     color: "#e07b28", bg: "#fff3e0" },
                  { label: "Total Keseluruhan",value: totalFine,                                            color: "#5591c2", bg: "#e8f4fd" },
                ].map(c => (
                  <div key={c.label} style={{
                    flex: "1 1 150px", background: c.bg, borderRadius: 14,
                    padding: "14px 18px", textAlign: "center",
                  }}>
                    <div style={{ fontSize: 11, color: c.color, fontWeight: 600, marginBottom: 4, fontFamily: "'Poppins', sans-serif" }}>
                      {c.label}
                    </div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: c.color, fontFamily: "'Poppins', sans-serif" }}>
                      {c.value ? formatRupiah(c.value) : "—"}
                    </div>
                  </div>
                ))}
              </div>

              {[...activeLoans, ...history].filter(l => l.fine > 0).length === 0
                ? <EmptyState
                    icon="🎉"
                    title="Tidak ada denda!"
                    desc={"Denda akan muncul otomatis jika ada\nketerlambatan pengembalian buku."}
                  />
                : <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {[...activeLoans, ...history].filter(l => l.fine > 0).map(l => {
                      const lateDays = Math.round(l.fine / 1500);
                      return (
                        <div key={l.id} style={{
                          display: "flex", alignItems: "center", gap: 14,
                          background: "#fafcff", borderRadius: 14, padding: "14px 18px",
                          border: "1px solid #f0f5fa",
                        }}>
                          <div style={{
                            width: 42, height: 54, borderRadius: 8, flexShrink: 0,
                            background: `${l.color || "#5591c2"}22`,
                            display: "flex", alignItems: "center", justifyContent: "center",
                            fontSize: 20,
                          }}>
                            {l.cover || "📖"}
                          </div>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontWeight: 700, fontSize: 13, color: "#2d4a62", fontFamily: "'Poppins', sans-serif" }}>
                              {l.title}
                            </div>
                            <div style={{ fontSize: 11, color: "#8aa6be", fontFamily: "'Poppins', sans-serif" }}>
                              Terlambat {lateDays} hari · Jatuh tempo {new Date(l.dueDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })}
                            </div>
                          </div>
                          <div style={{ textAlign: "right" }}>
                            <div style={{ fontWeight: 800, fontSize: 14, color: "#e04b4b", fontFamily: "'Poppins', sans-serif" }}>
                              {formatRupiah(l.fine)}
                            </div>
                            <StatusBadge status={l.status} />
                          </div>
                        </div>
                      );
                    })}
                  </div>
              }

              {totalFine > 0 && (
                <button style={{
                  width: "100%", marginTop: 20, padding: "13px 0",
                  background: "linear-gradient(135deg, #2d4a62, #5591c2)",
                  color: "white", border: "none", borderRadius: 12,
                  fontSize: 14, fontWeight: 700, cursor: "pointer",
                  fontFamily: "'Poppins', sans-serif",
                  boxShadow: "0 8px 24px rgba(85,145,194,0.3)",
                }}>
                  💳 Bayar Semua Denda — {formatRupiah(totalFine)}
                </button>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}