import { useState } from "react";

// ═══════════════════════════════════════════════════════════════
//  LOADING SCREEN
// ═══════════════════════════════════════════════════════════════
function LoadingScreen() {
  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #ffe0f0 0%, #5591c2 100%)",
      display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      fontFamily: "'Poppins', sans-serif",
    }}>
      <style>{`
        @keyframes pulse-ring {
          0%   { transform: scale(0.85); opacity: 0.6; }
          50%  { transform: scale(1.1);  opacity: 0.2; }
          100% { transform: scale(0.85); opacity: 0.6; }
        }
        @keyframes bounce-dot {
          0%, 80%, 100% { transform: translateY(0);    opacity: 0.4; }
          40%           { transform: translateY(-10px); opacity: 1;   }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{ position: "relative", marginBottom: 32 }}>
        <div style={{
          position: "absolute", inset: -16, borderRadius: "50%",
          background: "rgba(255,255,255,0.25)",
          animation: "pulse-ring 2s ease-in-out infinite",
        }} />
        <div style={{
          width: 88, height: 88, borderRadius: "50%",
          background: "rgba(255,255,255,0.92)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 8px 32px rgba(45,74,98,0.18)",
          fontSize: 40,
          animation: "fade-in-up 0.5s ease both",
        }}>
          📚
        </div>
      </div>

      <div style={{ animation: "fade-in-up 0.5s ease 0.15s both", textAlign: "center", marginBottom: 40 }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: "white", letterSpacing: "-0.5px" }}>
          Literasea
        </div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginTop: 4 }}>
          Sistem Perpustakaan Digital
        </div>
      </div>

      <div style={{ display: "flex", gap: 10, animation: "fade-in-up 0.5s ease 0.3s both" }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: 10, height: 10, borderRadius: "50%",
            background: "rgba(255,255,255,0.85)",
            animation: `bounce-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
          }} />
        ))}
      </div>

      <div style={{
        marginTop: 40, fontSize: 12, color: "rgba(255,255,255,0.45)",
        animation: "fade-in-up 0.5s ease 0.45s both",
      }}>
        Memuat halaman...
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  FORM INPUT (shared)
// ═══════════════════════════════════════════════════════════════
function FormInput({ label, id, type = "text", placeholder, value, onChange, disabled }) {
  const [focused, setFocused] = useState(false);
  return (
    <div style={{ marginBottom: 14 }}>
      <label htmlFor={id} style={{
        display: "block", fontSize: 11, fontWeight: 700,
        color: "#5591c2", marginBottom: 5,
        letterSpacing: "0.05em", textTransform: "uppercase",
      }}>
        {label}
      </label>
      <input
        id={id} type={type} placeholder={placeholder}
        value={value} onChange={onChange} disabled={disabled}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: "100%", padding: "11px 14px",
          border: `1.5px solid ${focused ? "#5591c2" : "#dce9f5"}`,
          borderRadius: 12, fontSize: 14, color: "#2d4a62",
          outline: "none", background: "white",
          fontFamily: "'Poppins', sans-serif",
          boxShadow: focused ? "0 0 0 3px rgba(85,145,194,0.12)" : "none",
          transition: "border 0.2s, box-shadow 0.2s",
          opacity: disabled ? 0.6 : 1,
          boxSizing: "border-box",
        }}
      />
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  LOGIN PAGE
// ═══════════════════════════════════════════════════════════════
//
// Props:
//   onLogin({ username, password })                               → Promise<user>
//   onRegister({ firstName, lastName, username, email, dept, password }) → Promise<user>
//   onLoginSuccess(user)                                          → void
//
// Contoh sambung ke backend:
//   onLogin={({ username, password }) =>
//     fetch("/api/auth/login", { method:"POST", headers:{"Content-Type":"application/json"},
//       body: JSON.stringify({ username, password }) })
//     .then(r => { if (!r.ok) throw new Error("Username atau password salah!"); return r.json(); })
//   }
//
function LoginPage({ onLogin, onRegister, onLoginSuccess }) {
  const [tab, setTab]                   = useState("login");
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [error, setError]               = useState("");
  const [successMsg, setSuccessMsg]     = useState("");

  const [lUser, setLUser] = useState("");
  const [lPass, setLPass] = useState("");

  const [rFirst, setRFirst] = useState("");
  const [rLast,  setRLast]  = useState("");
  const [rUser,  setRUser]  = useState("");
  const [rEmail, setREmail] = useState("");
  const [rDept,  setRDept]  = useState("");
  const [rPass,  setRPass]  = useState("");
  const [rPass2, setRPass2] = useState("");

  function switchTab(t) { setTab(t); setError(""); setSuccessMsg(""); }

  async function handleLogin() {
    setError(""); setSuccessMsg("");
    if (!lUser.trim() || !lPass) { setError("Isi username dan password!"); return; }
    setLoadingSubmit(true);
    try {
      const user = onLogin
        ? await onLogin({ username: lUser.trim(), password: lPass })
        : { name: lUser.trim(), nim: "-", email: "-", avatar: lUser.slice(0, 2).toUpperCase(), memberSince: "-", totalBorrowed: 0 };
      onLoginSuccess?.(user);
    } catch (e) {
      setError(e.message || "Username atau password salah!");
    } finally {
      setLoadingSubmit(false);
    }
  }

  async function handleRegister() {
    setError(""); setSuccessMsg("");
    if (!rFirst || !rLast || !rUser || !rEmail || !rDept || !rPass) { setError("Lengkapi semua data!"); return; }
    if (rPass.length < 6) { setError("Password minimal 6 karakter!"); return; }
    if (rPass !== rPass2) { setError("Konfirmasi password tidak cocok!"); return; }
    setLoadingSubmit(true);
    try {
      const user = onRegister
        ? await onRegister({ firstName: rFirst, lastName: rLast, username: rUser, email: rEmail, dept: rDept, password: rPass })
        : {
            name: `${rFirst} ${rLast}`,
            nim: "-",
            email: rEmail,
            avatar: (rFirst[0] + rLast[0]).toUpperCase(),
            memberSince: new Date().toLocaleDateString("id-ID", { month: "long", year: "numeric" }),
            totalBorrowed: 0,
          };
      setSuccessMsg("✓ Akun berhasil dibuat! Mengalihkan ke dashboard...");
      setTimeout(() => onLoginSuccess?.(user), 1400);
    } catch (e) {
      setError(e.message || "Registrasi gagal. Coba lagi.");
      setLoadingSubmit(false);
    }
  }

  const submitBtn = (label, loadingLabel, onClick) => (
    <button
      onClick={onClick}
      disabled={loadingSubmit}
      style={{
        width: "100%", padding: "13px 0", marginTop: 6,
        background: loadingSubmit ? "#a8c8e0" : "linear-gradient(135deg, #2d4a62, #5591c2)",
        color: "white", border: "none", borderRadius: 12,
        fontSize: 14, fontWeight: 700,
        cursor: loadingSubmit ? "not-allowed" : "pointer",
        fontFamily: "'Poppins', sans-serif",
        transition: "all 0.2s",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
      }}
    >
      {loadingSubmit ? (
        <>
          <div style={{
            width: 16, height: 16, borderRadius: "50%",
            border: "2.5px solid rgba(255,255,255,0.35)",
            borderTopColor: "white",
            animation: "spin 0.7s linear infinite",
          }} />
          {loadingLabel}
        </>
      ) : label}
    </button>
  );

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #ffe0f0 0%, #5591c2 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20, fontFamily: "'Poppins', sans-serif",
    }}>
      <style>{`
        @keyframes fade-in-up { from { opacity:0; transform:translateY(20px); } to { opacity:1; transform:translateY(0); } }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>

      <div style={{
        background: "rgba(255,255,255,0.96)", borderRadius: 24, padding: "40px 36px",
        width: "100%", maxWidth: 420,
        boxShadow: "0 12px 48px rgba(85,145,194,0.22)",
        animation: "fade-in-up 0.5s ease both",
      }}>
        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ fontSize: 46, marginBottom: 8 }}>📚</div>
          <h1 style={{ fontSize: 26, fontWeight: 800, color: "#2d4a62", margin: "0 0 4px", fontFamily: "'Poppins', sans-serif" }}>
            Literasea
          </h1>
          <p style={{ fontSize: 12, color: "#8aa6be", margin: 0 }}>Sistem Perpustakaan Digital</p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", background: "#f0f5fa", borderRadius: 12, padding: 4, gap: 4, marginBottom: 24 }}>
          {["login", "register"].map(t => (
            <button key={t} onClick={() => switchTab(t)} style={{
              flex: 1, border: "none", borderRadius: 9, padding: "10px 0",
              fontSize: 13, fontWeight: 700, cursor: "pointer",
              fontFamily: "'Poppins', sans-serif", transition: "all 0.2s",
              background: tab === t ? "white" : "transparent",
              color: tab === t ? "#5591c2" : "#8aa6be",
              boxShadow: tab === t ? "0 2px 8px rgba(85,145,194,0.15)" : "none",
            }}>
              {t === "login" ? "Masuk" : "Daftar Baru"}
            </button>
          ))}
        </div>

        {/* Messages */}
        {error && (
          <div style={{ background: "#fdecea", color: "#e04b4b", fontSize: 12, padding: "9px 13px", borderRadius: 8, marginBottom: 14, borderLeft: "3px solid #e04b4b", fontWeight: 500 }}>
            {error}
          </div>
        )}
        {successMsg && (
          <div style={{ background: "#eafaf1", color: "#3dba7e", fontSize: 12, padding: "9px 13px", borderRadius: 8, marginBottom: 14, fontWeight: 500 }}>
            {successMsg}
          </div>
        )}

        {/* LOGIN FORM */}
        {tab === "login" && (
          <div>
            <FormInput label="Username" id="l-user" placeholder="Masukkan username kamu" value={lUser} onChange={e => setLUser(e.target.value)} disabled={loadingSubmit} />
            <FormInput label="Password" id="l-pass" type="password" placeholder="••••••••" value={lPass} onChange={e => setLPass(e.target.value)} disabled={loadingSubmit} />
            {submitBtn("Masuk ke Literasea", "Memverifikasi...", handleLogin)}
            <p style={{ textAlign: "center", fontSize: 11, color: "#8aa6be", marginTop: 14 }}>
              Belum punya akun?{" "}
              <span onClick={() => switchTab("register")} style={{ color: "#5591c2", fontWeight: 700, cursor: "pointer" }}>
                Daftar sekarang
              </span>
            </p>
          </div>
        )}

        {/* REGISTER FORM */}
        {tab === "register" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <FormInput label="Nama Depan" id="r-first" placeholder="Nama depan" value={rFirst} onChange={e => setRFirst(e.target.value)} disabled={loadingSubmit} />
              <FormInput label="Nama Belakang" id="r-last" placeholder="Nama belakang" value={rLast} onChange={e => setRLast(e.target.value)} disabled={loadingSubmit} />
            </div>
            <FormInput label="Username" id="r-user" placeholder="Buat username unik" value={rUser} onChange={e => setRUser(e.target.value)} disabled={loadingSubmit} />
            <FormInput label="Email" id="r-email" type="email" placeholder="email@kamu.com" value={rEmail} onChange={e => setREmail(e.target.value)} disabled={loadingSubmit} />

            <div style={{ marginBottom: 14 }}>
              <label style={{ display: "block", fontSize: 11, fontWeight: 700, color: "#5591c2", marginBottom: 5, letterSpacing: "0.05em", textTransform: "uppercase" }}>
                Jurusan / Fakultas
              </label>
              <select value={rDept} onChange={e => setRDept(e.target.value)} disabled={loadingSubmit} style={{
                width: "100%", padding: "11px 14px",
                border: "1.5px solid #dce9f5", borderRadius: 12,
                fontSize: 14, color: rDept ? "#2d4a62" : "#8aa6be",
                background: "white", outline: "none",
                fontFamily: "'Poppins', sans-serif", boxSizing: "border-box",
                opacity: loadingSubmit ? 0.6 : 1,
              }}>
                <option value="">-- Pilih Jurusan --</option>
                {["Ilmu Perpustakaan","Sastra Indonesia","Pendidikan Bahasa","Komunikasi","Informatika","Ekonomi","Lainnya"].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <FormInput label="Password" id="r-pass" type="password" placeholder="Min. 6 karakter" value={rPass} onChange={e => setRPass(e.target.value)} disabled={loadingSubmit} />
              <FormInput label="Konfirmasi" id="r-pass2" type="password" placeholder="Ulangi password" value={rPass2} onChange={e => setRPass2(e.target.value)} disabled={loadingSubmit} />
            </div>

            {submitBtn("Daftarkan Akun", "Mendaftarkan...", handleRegister)}
            <p style={{ textAlign: "center", fontSize: 11, color: "#8aa6be", marginTop: 14 }}>
              Sudah punya akun?{" "}
              <span onClick={() => switchTab("login")} style={{ color: "#5591c2", fontWeight: 700, cursor: "pointer" }}>
                Masuk di sini
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  DASHBOARD COMPONENTS
// ═══════════════════════════════════════════════════════════════

function formatRupiah(n) {
  if (n == null || n === "—") return "—";
  return "Rp " + Number(n).toLocaleString("id-ID");
}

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
      width, height, borderRadius: 8, background: "#e8f0f8", marginBottom: mb,
      animation: "shimmer 1.8s ease-in-out infinite",
    }} />
  );
}

function StatCard({ icon, label, sub, value, accentColor }) {
  return (
    <div style={{
      flex: "1 1 150px", minWidth: 140, background: "white",
      border: "1.5px solid #dce9f5", borderRadius: 16, padding: "18px 20px",
      position: "relative", overflow: "hidden",
    }}>
      <div style={{ position: "absolute", top: -12, right: -12, width: 64, height: 64, borderRadius: "50%", background: `${accentColor}12` }} />
      <div style={{ fontSize: 26, marginBottom: 8 }}>{icon}</div>
      <div style={{ fontSize: 22, fontWeight: 800, color: accentColor, fontFamily: "'Poppins', sans-serif" }}>
        {value ?? "—"}
      </div>
      <div style={{ fontSize: 12, color: "#4a6b85", fontWeight: 600, fontFamily: "'Poppins', sans-serif" }}>{label}</div>
      {sub && <div style={{ fontSize: 11, color: "#8aa6be", marginTop: 2, fontFamily: "'Poppins', sans-serif" }}>{sub}</div>}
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
    <span style={{ background: s.bg, color: s.color, fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 50, fontFamily: "'Poppins', sans-serif" }}>
      {s.label}
    </span>
  );
}

function LoanCard({ loan }) {
  const today = new Date();
  const due   = new Date(loan.dueDate);
  const borrow = new Date(loan.borrowDate);
  const durationDays = Math.max(1, Math.round((due - borrow) / 86400000));
  const daysLeft     = Math.ceil((due - today) / 86400000);
  const progress     = Math.max(0, Math.min(100, ((durationDays - Math.max(0, daysLeft)) / durationDays) * 100));
  const isOverdue    = loan.status === "overdue" || daysLeft < 0;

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
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26,
      }}>
        {loan.cover || "📖"}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 4 }}>
          <div>
            <div style={{ fontWeight: 700, fontSize: 14, color: "#2d4a62", fontFamily: "'Poppins', sans-serif" }}>{loan.title}</div>
            <div style={{ fontSize: 12, color: "#8aa6be", fontFamily: "'Poppins', sans-serif" }}>{loan.author}</div>
          </div>
          <StatusBadge status={loan.status} />
        </div>
        <div style={{ margin: "10px 0 6px" }}>
          <div style={{ height: 5, background: "#f0f5fa", borderRadius: 10, overflow: "hidden" }}>
            <div style={{
              height: "100%", borderRadius: 10, width: `${progress}%`,
              background: isOverdue ? "linear-gradient(90deg,#f97316,#ef4444)" : `linear-gradient(90deg,${loan.color || "#5591c2"}99,${loan.color || "#5591c2"})`,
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
            {isOverdue ? `⚠️ Terlambat ${Math.abs(daysLeft)} hari` : `${daysLeft} hari tersisa`}
          </span>
          {loan.fine > 0 && (
            <span style={{ background: "#fdecea", color: "#e04b4b", fontSize: 11, fontWeight: 700, padding: "3px 10px", borderRadius: 50, fontFamily: "'Poppins', sans-serif" }}>
              Denda: {formatRupiah(loan.fine)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function HistoryRow({ item }) {
  const duration = Math.round((new Date(item.dueDate) - new Date(item.borrowDate)) / 86400000);
  const stars = "★".repeat(item.rating || 0) + "☆".repeat(5 - (item.rating || 0));
  return (
    <div style={{ display: "flex", gap: 14, alignItems: "center", padding: "14px 0", borderBottom: "1px solid #f0f5fa" }}>
      <div style={{
        width: 42, height: 54, borderRadius: 8, flexShrink: 0,
        background: `${item.color || "#5591c2"}22`,
        border: `1px solid ${item.color || "#5591c2"}33`,
        display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20,
      }}>
        {item.cover || "📖"}
      </div>
      <div style={{ flex: 1 }}>
        <div style={{ fontWeight: 700, fontSize: 13, color: "#2d4a62", fontFamily: "'Poppins', sans-serif" }}>{item.title}</div>
        <div style={{ fontSize: 11, color: "#8aa6be", fontFamily: "'Poppins', sans-serif" }}>{item.author} · {duration} hari peminjaman</div>
        <div style={{ fontSize: 11, color: "#f5a623", marginTop: 2 }}>{stars}</div>
      </div>
      <div style={{ textAlign: "right", flexShrink: 0 }}>
        <StatusBadge status={item.status} />
        <div style={{ fontSize: 11, color: "#8aa6be", marginTop: 4, fontFamily: "'Poppins', sans-serif" }}>
          Kembali: {item.returnDate ? new Date(item.returnDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" }) : "—"}
        </div>
        {item.fine > 0
          ? <div style={{ fontSize: 11, color: "#e07b28", fontWeight: 700, marginTop: 2, fontFamily: "'Poppins', sans-serif" }}>Denda: {formatRupiah(item.fine)}</div>
          : <div style={{ fontSize: 11, color: "#3dba7e", fontWeight: 700, marginTop: 2, fontFamily: "'Poppins', sans-serif" }}>✓ Tidak ada denda</div>
        }
      </div>
    </div>
  );
}

function EmptyState({ icon, title, desc }) {
  return (
    <div style={{ textAlign: "center", padding: "44px 20px" }}>
      <div style={{ fontSize: 44, marginBottom: 14 }}>{icon}</div>
      <div style={{ fontWeight: 700, fontSize: 14, color: "#2d4a62", marginBottom: 6, fontFamily: "'Poppins', sans-serif" }}>{title}</div>
      <div style={{ fontSize: 12, color: "#8aa6be", lineHeight: 1.7, fontFamily: "'Poppins', sans-serif" }}>{desc}</div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════
//  DASHBOARD
// ═══════════════════════════════════════════════════════════════
//
// Props:
//   user        → object dari login/register (atau dari DB)
//   activeLoans → array dari DB (default [])
//   history     → array dari DB (default [])
//   onLogout    → void — dipanggil saat user klik tombol keluar
//
function PerpusDashboard({ user, activeLoans = [], history = [], onLogout }) {
  const [tab, setTab] = useState("overview");

  const totalFine    = [...activeLoans, ...history].reduce((s, l) => s + (l.fine || 0), 0);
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
        @keyframes shimmer { 0%,100%{opacity:1} 50%{opacity:0.45} }
        @keyframes fade-in-up { from{opacity:0;transform:translateY(16px)} to{opacity:1;transform:translateY(0)} }
      `}</style>

      <div style={{ maxWidth: 860, margin: "0 auto", animation: "fade-in-up 0.45s ease both" }}>

        {/* PROFILE CARD */}
        <div style={{
          background: "rgba(255,255,255,0.96)", borderRadius: 24, padding: "24px 28px",
          boxShadow: "0 12px 40px rgba(85,145,194,0.18)", marginBottom: 16,
          display: "flex", gap: 18, alignItems: "center", flexWrap: "wrap",
        }}>
          {user
            ? <Avatar initials={user.avatar} />
            : <div style={{ width: 56, height: 56, borderRadius: "50%", flexShrink: 0, background: "#e8f0f8", animation: "shimmer 1.8s ease-in-out infinite" }} />
          }
          <div style={{ flex: 1, minWidth: 180 }}>
            {user
              ? <>
                  <div style={{ fontWeight: 800, fontSize: 18, color: "#2d4a62", fontFamily: "'Poppins', sans-serif" }}>{user.name}</div>
                  <div style={{ fontSize: 12, color: "#8aa6be", marginTop: 2, fontFamily: "'Poppins', sans-serif" }}>{user.nim} · {user.email}</div>
                  <div style={{ fontSize: 11, color: "#b0c8db", marginTop: 2, fontFamily: "'Poppins', sans-serif" }}>🎓 Anggota sejak {user.memberSince}</div>
                </>
              : <>
                  <SkeletonLine width="55%" height={16} mb={8} />
                  <SkeletonLine width="75%" height={12} mb={6} />
                  <SkeletonLine width="40%" height={11} />
                </>
            }
          </div>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
            {totalFine > 0 && (
              <div style={{ background: "#fdecea", borderRadius: 14, padding: "10px 18px", textAlign: "center" }}>
                <div style={{ fontSize: 11, color: "#e04b4b", fontWeight: 600, fontFamily: "'Poppins', sans-serif" }}>Total Denda</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#e04b4b", fontFamily: "'Poppins', sans-serif" }}>{formatRupiah(totalFine)}</div>
              </div>
            )}
            {/* Tombol Keluar */}
            <button
              onClick={onLogout}
              style={{
                background: "none", border: "1.5px solid #dce9f5", borderRadius: 10,
                padding: "7px 16px", fontSize: 12, fontWeight: 600,
                color: "#8aa6be", cursor: "pointer", fontFamily: "'Poppins', sans-serif",
                transition: "all 0.2s",
              }}
              onMouseEnter={e => { e.target.style.borderColor = "#e04b4b"; e.target.style.color = "#e04b4b"; }}
              onMouseLeave={e => { e.target.style.borderColor = "#dce9f5"; e.target.style.color = "#8aa6be"; }}
            >
              Keluar →
            </button>
          </div>
        </div>

        {/* STAT CARDS */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 16 }}>
          <StatCard icon="📖" label="Total Dipinjam"  sub="Sepanjang waktu"    value={user?.totalBorrowed ?? "—"} accentColor="#5591c2" />
          <StatCard icon="📚" label="Sedang Dipinjam" sub="Aktif sekarang"     value={activeLoans.length || "—"} accentColor="#a86ee7" />
          <StatCard icon="⚠️" label="Buku Terlambat"  sub="Perlu dikembalikan" value={overdueCount || "—"}        accentColor="#e04b4b" />
          <StatCard icon="💰" label="Total Denda"      sub="Belum dibayar"      value={totalFine ? formatRupiah(totalFine) : "—"} accentColor="#e07b28" />
        </div>

        {/* TABS */}
        <div style={{
          background: "rgba(255,255,255,0.72)", borderRadius: 14, padding: 5,
          display: "flex", gap: 4, marginBottom: 16, backdropFilter: "blur(8px)",
        }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              flex: 1,
              border: tab === t.id ? "1.5px solid #dce9f5" : "1.5px solid transparent",
              borderRadius: 10, padding: "10px 0",
              fontSize: 13, fontWeight: 700, cursor: "pointer",
              fontFamily: "'Poppins', sans-serif", transition: "all 0.2s ease",
              background: tab === t.id ? "white" : "transparent",
              color: tab === t.id ? "#5591c2" : "#8aa6be",
              boxShadow: tab === t.id ? "0 4px 14px rgba(85,145,194,0.15)" : "none",
            }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* TAB CONTENT */}
        <div style={{ background: "rgba(255,255,255,0.96)", borderRadius: 24, padding: "26px 28px", boxShadow: "0 8px 30px rgba(85,145,194,0.12)" }}>

          {/* OVERVIEW */}
          {tab === "overview" && (
            <div>
              <h3 style={{ color: "#2d4a62", marginBottom: 16, fontSize: 15, fontWeight: 800, fontFamily: "'Poppins', sans-serif" }}>📌 Peminjaman Aktif</h3>
              {activeLoans.length === 0
                ? <EmptyState icon="📭" title="Belum ada peminjaman aktif" desc={"Peminjaman aktif akan muncul di sini\nsetelah kamu meminjam buku dari perpustakaan."} />
                : <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>{activeLoans.map(l => <LoanCard key={l.id} loan={l} />)}</div>
              }
              <div style={{ borderTop: "1.5px solid #f0f5fa", margin: "22px 0 18px" }} />
              <h3 style={{ color: "#2d4a62", marginBottom: 16, fontSize: 15, fontWeight: 800, fontFamily: "'Poppins', sans-serif" }}>🕐 Riwayat Terbaru</h3>
              {history.length === 0
                ? <EmptyState icon="🕐" title="Riwayat belum ada" desc={"Riwayat peminjaman akan tercatat otomatis\nsetelah buku dikembalikan."} />
                : <>
                    {history.slice(0, 3).map(h => <HistoryRow key={h.id} item={h} />)}
                    <button onClick={() => setTab("history")} style={{
                      marginTop: 14, background: "none", border: "1.5px solid #dce9f5",
                      borderRadius: 50, padding: "8px 22px", color: "#5591c2",
                      fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "'Poppins', sans-serif",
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
                <h3 style={{ color: "#2d4a62", fontSize: 15, fontWeight: 800, fontFamily: "'Poppins', sans-serif" }}>📚 Peminjaman Aktif ({activeLoans.length})</h3>
                <span style={{ background: "#e8f4fd", color: "#5591c2", fontSize: 12, fontWeight: 700, padding: "4px 14px", borderRadius: 50, fontFamily: "'Poppins', sans-serif" }}>Maks. 3 buku</span>
              </div>
              {activeLoans.length === 0
                ? <EmptyState icon="📭" title="Tidak ada peminjaman aktif" desc={"Data peminjaman akan ditarik dari database\nsetelah kamu meminjam buku."} />
                : <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>{activeLoans.map(l => <LoanCard key={l.id} loan={l} />)}</div>
              }
              <div style={{ marginTop: 22, background: "#f4f8fc", borderRadius: 16, padding: "16px 20px", border: "1px dashed #b0c8db" }}>
                <div style={{ fontWeight: 700, color: "#4a6b85", fontSize: 13, marginBottom: 10, fontFamily: "'Poppins', sans-serif" }}>📋 Aturan Peminjaman</div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
                  {[["⏱️ Rentang peminjaman","14 hari"],["🔄 Maks. perpanjang","1× (7 hari)"],["📚 Batas buku","3 buku sekaligus"],["💸 Denda keterlambatan","Rp 1.500/hari"]].map(([k,v]) => (
                    <div key={k} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", background: "white", borderRadius: 10, padding: "8px 14px" }}>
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
                <h3 style={{ color: "#2d4a62", fontSize: 15, fontWeight: 800, fontFamily: "'Poppins', sans-serif" }}>🕐 Riwayat Buku ({history.length})</h3>
                <span style={{ background: "#eafaf1", color: "#3dba7e", fontSize: 12, fontWeight: 700, padding: "4px 14px", borderRadius: 50, fontFamily: "'Poppins', sans-serif" }}>
                  Total: {user?.totalBorrowed ?? "—"} buku
                </span>
              </div>
              {history.length === 0
                ? <EmptyState icon="🕐" title="Riwayat belum ada" desc={"Semua buku yang pernah dipinjam dan dikembalikan\nakan tercatat di sini secara otomatis."} />
                : history.map(h => <HistoryRow key={h.id} item={h} />)
              }
            </div>
          )}

          {/* FINES */}
          {tab === "fines" && (
            <div>
              <h3 style={{ color: "#2d4a62", fontSize: 15, fontWeight: 800, marginBottom: 20, fontFamily: "'Poppins', sans-serif" }}>💳 Rincian Denda</h3>
              <div style={{ display: "flex", gap: 10, marginBottom: 22, flexWrap: "wrap" }}>
                {[
                  { label: "Denda Aktif",       value: activeLoans.reduce((s,l) => s+(l.fine||0),0), color: "#e04b4b", bg: "#fdecea" },
                  { label: "Denda Historis",    value: history.reduce((s,l) => s+(l.fine||0),0),     color: "#e07b28", bg: "#fff3e0" },
                  { label: "Total Keseluruhan", value: totalFine,                                     color: "#5591c2", bg: "#e8f4fd" },
                ].map(c => (
                  <div key={c.label} style={{ flex: "1 1 150px", background: c.bg, borderRadius: 14, padding: "14px 18px", textAlign: "center" }}>
                    <div style={{ fontSize: 11, color: c.color, fontWeight: 600, marginBottom: 4, fontFamily: "'Poppins', sans-serif" }}>{c.label}</div>
                    <div style={{ fontSize: 18, fontWeight: 800, color: c.color, fontFamily: "'Poppins', sans-serif" }}>{c.value ? formatRupiah(c.value) : "—"}</div>
                  </div>
                ))}
              </div>
              {[...activeLoans, ...history].filter(l => l.fine > 0).length === 0
                ? <EmptyState icon="🎉" title="Tidak ada denda!" desc={"Denda akan muncul otomatis jika ada\nketerlambatan pengembalian buku."} />
                : <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                    {[...activeLoans, ...history].filter(l => l.fine > 0).map(l => (
                      <div key={l.id} style={{ display: "flex", alignItems: "center", gap: 14, background: "#fafcff", borderRadius: 14, padding: "14px 18px", border: "1px solid #f0f5fa" }}>
                        <div style={{ width: 42, height: 54, borderRadius: 8, flexShrink: 0, background: `${l.color||"#5591c2"}22`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>
                          {l.cover || "📖"}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, fontSize: 13, color: "#2d4a62", fontFamily: "'Poppins', sans-serif" }}>{l.title}</div>
                          <div style={{ fontSize: 11, color: "#8aa6be", fontFamily: "'Poppins', sans-serif" }}>
                            Terlambat {Math.round(l.fine/1500)} hari · Jatuh tempo {new Date(l.dueDate).toLocaleDateString("id-ID",{day:"numeric",month:"short",year:"numeric"})}
                          </div>
                        </div>
                        <div style={{ textAlign: "right" }}>
                          <div style={{ fontWeight: 800, fontSize: 14, color: "#e04b4b", fontFamily: "'Poppins', sans-serif" }}>{formatRupiah(l.fine)}</div>
                          <StatusBadge status={l.status} />
                        </div>
                      </div>
                    ))}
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

// ═══════════════════════════════════════════════════════════════
//  APP ROOT — handle routing Login ↔ Dashboard
// ═══════════════════════════════════════════════════════════════
//
// Alur:
//   1. Tampilkan LoadingScreen (cek sesi / token)
//   2. Jika ada sesi aktif → langsung ke Dashboard
//   3. Jika tidak → tampilkan LoginPage
//   4. Setelah login/register sukses → pindah ke Dashboard
//   5. Klik "Keluar" → hapus sesi, kembali ke LoginPage
//
// Sambung ke backend:
//   Ganti bagian onLogin / onRegister dengan fetch ke API kamu.
//   Setelah dapat user object, simpan token ke localStorage jika perlu.
//
export default function App() {
  const [phase, setPhase]             = useState("loading"); // "loading" | "login" | "dashboard"
  const [currentUser, setCurrentUser] = useState(null);
  const [activeLoans]                 = useState([]);  // ← ganti dengan fetch dari DB
  const [history]                     = useState([]);  // ← ganti dengan fetch dari DB

  // Simulasi cek sesi awal (ganti dengan cek token nyata)
  useState(() => {
    const t = setTimeout(() => {
      // Contoh cek token:
      // const token = localStorage.getItem("token");
      // if (token) { fetchUser(token).then(user => { setCurrentUser(user); setPhase("dashboard"); }); }
      // else setPhase("login");
      setPhase("login");
    }, 1800);
    return () => clearTimeout(t);
  });

  function handleLoginSuccess(user) {
    setCurrentUser(user);
    setPhase("dashboard");
  }

  function handleLogout() {
    // localStorage.removeItem("token"); // hapus token jika pakai
    setCurrentUser(null);
    setPhase("login");
  }

  // ── SAMBUNG KE BACKEND ──────────────────────────────────────
  // Ganti fungsi di bawah dengan fetch ke API kamu:
  //
  // async function apiLogin({ username, password }) {
  //   const r = await fetch("/api/auth/login", {
  //     method: "POST", headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ username, password }),
  //   });
  //   if (!r.ok) throw new Error("Username atau password salah!");
  //   return r.json(); // harus return user object
  // }
  //
  // async function apiRegister({ firstName, lastName, username, email, dept, password }) {
  //   const r = await fetch("/api/auth/register", {
  //     method: "POST", headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({ firstName, lastName, username, email, dept, password }),
  //   });
  //   if (!r.ok) throw new Error("Registrasi gagal.");
  //   return r.json();
  // }

  if (phase === "loading")   return <LoadingScreen />;
  if (phase === "dashboard") return (
    <PerpusDashboard
      user={currentUser}
      activeLoans={activeLoans}
      history={history}
      onLogout={handleLogout}
    />
  );

  return (
    <LoginPage
      onLogin={null}        // ← ganti: onLogin={apiLogin}
      onRegister={null}     // ← ganti: onRegister={apiRegister}
      onLoginSuccess={handleLoginSuccess}
    />
  );
}