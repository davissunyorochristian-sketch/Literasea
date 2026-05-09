import { useState, useEffect } from "react";

// ─── UTILS ────────────────────────────────────────────────────────────────────
function getInitials(name = "") {
  return name.split(" ").map(w => w[0]).join("").slice(0, 2).toUpperCase();
}

// ─── LOADING SCREEN ───────────────────────────────────────────────────────────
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
          0%, 80%, 100% { transform: translateY(0);   opacity: 0.4; }
          40%            { transform: translateY(-10px); opacity: 1;   }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      {/* Logo + pulse ring */}
      <div style={{ position: "relative", marginBottom: 32 }}>
        <div style={{
          position: "absolute", inset: -16,
          borderRadius: "50%",
          background: "rgba(255,255,255,0.25)",
          animation: "pulse-ring 2s ease-in-out infinite",
        }} />
        <div style={{
          width: 88, height: 88, borderRadius: "50%",
          background: "rgba(255,255,255,0.92)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 8px 32px rgba(45,74,98,0.18)",
          animation: "fade-in-up 0.5s ease both",
          overflow: "hidden"
        }}>
          <img 
            src="/logoPerpus2.png" 
            alt="Logo" 
            style={{ width: "60%", height: "auto", objectFit: "contain" }} 
          />
        </div>
      </div>

      {/* Brand */}
      <div style={{
        animation: "fade-in-up 0.5s ease 0.15s both",
        textAlign: "center", marginBottom: 40,
      }}>
        <div style={{ fontSize: 28, fontWeight: 800, color: "white", letterSpacing: "-0.5px" }}>
          Literasea
        </div>
        <div style={{ fontSize: 13, color: "rgba(255,255,255,0.65)", marginTop: 4 }}>
          Sistem Perpustakaan Digital
        </div>
      </div>

      {/* Bouncing dots */}
      <div style={{ display: "flex", gap: 10, animation: "fade-in-up 0.5s ease 0.3s both" }}>
        {[0, 1, 2].map(i => (
          <div key={i} style={{
            width: 10, height: 10, borderRadius: "50%",
            background: "rgba(255,255,255,0.85)",
            animation: `bounce-dot 1.2s ease-in-out ${i * 0.2}s infinite`,
          }} />
        ))}
      </div>

      {/* Tagline */}
      <div style={{
        marginTop: 40, fontSize: 12, color: "rgba(255,255,255,0.45)",
        animation: "fade-in-up 0.5s ease 0.45s both",
      }}>
        Memuat halaman...
      </div>
    </div>
  );
}

// ─── INPUT FIELD ─────────────────────────────────────────────────────────────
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

// ─── MAIN LOGIN PAGE ──────────────────────────────────────────────────────────
export default function LoginPage({ onLogin, onRegister, onLoginSuccess }) {
  const [tab, setTab]               = useState("login");
  const [loadingInit, setLoadingInit] = useState(true);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [error, setError]           = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  // Form: login
  const [lUser, setLUser] = useState("");
  const [lPass, setLPass] = useState("");

  // Form: register
  const [rFirst, setRFirst] = useState("");
  const [rLast,  setRLast]  = useState("");
  const [rUser,  setRUser]  = useState("");
  const [rEmail, setREmail] = useState("");
  const [rDept,  setRDept]  = useState("");
  const [rPass,  setRPass]  = useState("");
  const [rPass2, setRPass2] = useState("");

  useEffect(() => {
    const t = setTimeout(() => setLoadingInit(false), 1800);
    return () => clearTimeout(t);
  }, []);

  function switchTab(t) {
    setTab(t); setError(""); setSuccessMsg("");
  }

  async function handleLogin() {
    setError(""); setSuccessMsg("");
    if (!lUser.trim() || !lPass) { setError("Isi username dan password!"); return; }
    setLoadingSubmit(true);
    try {
      const user = onLogin
        ? await onLogin({ username: lUser.trim(), password: lPass })
        : null;
      onLoginSuccess?.(user);
    } catch (e) {
      setError(e.message || "Username atau password salah!");
    } finally {
      setLoadingSubmit(false);
    }
  }

  async function handleRegister() {
    setError(""); setSuccessMsg("");
    if (!rFirst || !rLast || !rUser || !rEmail || !rDept || !rPass) {
      setError("Lengkapi semua data!"); return;
    }
    if (rPass.length < 6) { setError("Password minimal 6 karakter!"); return; }
    if (rPass !== rPass2) { setError("Konfirmasi password tidak cocok!"); return; }
    setLoadingSubmit(true);
    try {
      await (onRegister
        ? onRegister({ firstName: rFirst, lastName: rLast, username: rUser, email: rEmail, dept: rDept, password: rPass })
        : Promise.resolve());
      setSuccessMsg("✓ Akun berhasil dibuat! Silakan masuk.");
      setRFirst(""); setRLast(""); setRUser(""); setREmail(""); setRDept(""); setRPass(""); setRPass2("");
      setTimeout(() => switchTab("login"), 1600);
    } catch (e) {
      setError(e.message || "Registrasi gagal. Coba lagi.");
    } finally {
      setLoadingSubmit(false);
    }
  }

  function handleKey(e, action) {
    if (e.key === "Enter") action();
  }

  if (loadingInit) return <LoadingScreen />;

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #ffe0f0 0%, #5591c2 100%)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: 20, fontFamily: "'Poppins', sans-serif",
    }}>
      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div style={{
        background: "rgba(255,255,255,0.96)",
        borderRadius: 24, padding: "40px 36px",
        width: "100%", maxWidth: 420,
        boxShadow: "0 12px 48px rgba(85,145,194,0.22)",
        animation: "fade-in-up 0.5s ease both",
      }}>

        {/* Logo */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <div style={{ marginBottom: 12 }}>
            <img 
              src="/logoPerpus2.png"
              alt="Logo" 
              style={{ width: 85, height: "auto", objectFit: "contain" }} 
            />
          </div>
          <h1 style={{
            fontSize: 26, fontWeight: 800, color: "#2d4a62",
            margin: "0 0 4px", fontFamily: "'Poppins', sans-serif",
          }}>
            Literasea
          </h1>
          <p style={{ fontSize: 12, color: "#8aa6be", margin: 0 }}>
            Sistem Perpustakaan Digital
          </p>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", background: "#f0f5fa",
          borderRadius: 12, padding: 4, gap: 4, marginBottom: 24,
        }}>
          {["login", "register"].map(t => (
            <button key={t} onClick={() => switchTab(t)} style={{
              flex: 1, border: "none", borderRadius: 9, padding: "10px 0",
              fontSize: 13, fontWeight: 700, cursor: "pointer",
              fontFamily: "'Poppins', sans-serif",
              transition: "all 0.2s",
              background: tab === t ? "white" : "transparent",
              color: tab === t ? "#5591c2" : "#8aa6be",
              boxShadow: tab === t ? "0 2px 8px rgba(85,145,194,0.15)" : "none",
            }}>
              {t === "login" ? "Masuk" : "Daftar Baru"}
            </button>
          ))}
        </div>

        {/* Message */}
        {error && (
          <div style={{
            background: "#fdecea", color: "#e04b4b", fontSize: 12,
            padding: "9px 13px", borderRadius: 8, marginBottom: 14,
            borderLeft: "3px solid #e04b4b", fontWeight: 500,
          }}>
            {error}
          </div>
        )}
        {successMsg && (
          <div style={{
            background: "#eafaf1", color: "#3dba7e", fontSize: 12,
            padding: "9px 13px", borderRadius: 8, marginBottom: 14,
            fontWeight: 500,
          }}>
            {successMsg}
          </div>
        )}

        {/* LOGIN FORM */}
        {tab === "login" && (
          <div>
            <FormInput
              label="Username" id="l-user" placeholder="Masukkan username kamu"
              value={lUser} onChange={e => setLUser(e.target.value)}
              disabled={loadingSubmit}
            />
            <FormInput
              label="Password" id="l-pass" type="password" placeholder="••••••••"
              value={lPass} onChange={e => setLPass(e.target.value)}
              disabled={loadingSubmit}
            />
            <button
              onClick={handleLogin}
              disabled={loadingSubmit}
              style={{
                width: "100%", padding: "13px 0", marginTop: 6,
                background: loadingSubmit
                  ? "#a8c8e0"
                  : "linear-gradient(135deg, #2d4a62, #5591c2)",
                color: "white", border: "none", borderRadius: 12,
                fontSize: 14, fontWeight: 700, cursor: loadingSubmit ? "not-allowed" : "pointer",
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
                  Memverifikasi...
                </>
              ) : "Masuk ke Literasea"}
            </button>

            <p style={{ textAlign: "center", fontSize: 11, color: "#8aa6be", marginTop: 14 }}>
              Belum punya akun?{" "}
              <span
                onClick={() => switchTab("register")}
                style={{ color: "#5591c2", fontWeight: 700, cursor: "pointer" }}
              >
                Daftar sekarang
              </span>
            </p>
          </div>
        )}

        {/* REGISTER FORM */}
        {tab === "register" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <FormInput
                label="Nama Depan" id="r-first" placeholder="Nama depan"
                value={rFirst} onChange={e => setRFirst(e.target.value)}
                disabled={loadingSubmit}
              />
              <FormInput
                label="Nama Belakang" id="r-last" placeholder="Nama belakang"
                value={rLast} onChange={e => setRLast(e.target.value)}
                disabled={loadingSubmit}
              />
            </div>
            <FormInput
              label="Username" id="r-user" placeholder="Buat username unik"
              value={rUser} onChange={e => setRUser(e.target.value)}
              disabled={loadingSubmit}
            />
            <FormInput
              label="Email" id="r-email" type="email" placeholder="email@kamu.com"
              value={rEmail} onChange={e => setREmail(e.target.value)}
              disabled={loadingSubmit}
            />

            {/* Jurusan dropdown */}
            <div style={{ marginBottom: 14 }}>
              <label style={{
                display: "block", fontSize: 11, fontWeight: 700,
                color: "#5591c2", marginBottom: 5,
                letterSpacing: "0.05em", textTransform: "uppercase",
              }}>
                Jurusan / Fakultas
              </label>
              <select
                value={rDept} onChange={e => setRDept(e.target.value)}
                disabled={loadingSubmit}
                style={{
                  width: "100%", padding: "11px 14px",
                  border: "1.5px solid #dce9f5", borderRadius: 12,
                  fontSize: 14, color: rDept ? "#2d4a62" : "#8aa6be",
                  background: "white", outline: "none",
                  fontFamily: "'Poppins', sans-serif",
                  boxSizing: "border-box",
                  opacity: loadingSubmit ? 0.6 : 1,
                }}
              >
                <option value="">-- Pilih Jurusan --</option>
                {["Ilmu Perpustakaan","Sastra Indonesia","Pendidikan Bahasa","Komunikasi","Informatika","Ekonomi","Lainnya"].map(d => (
                  <option key={d} value={d}>{d}</option>
                ))}
              </select>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
              <FormInput
                label="Password" id="r-pass" type="password" placeholder="Min. 6 karakter"
                value={rPass} onChange={e => setRPass(e.target.value)}
                disabled={loadingSubmit}
              />
              <FormInput
                label="Konfirmasi" id="r-pass2" type="password" placeholder="Ulangi password"
                value={rPass2} onChange={e => setRPass2(e.target.value)}
                disabled={loadingSubmit}
              />
            </div>

            <button
              onClick={handleRegister}
              disabled={loadingSubmit}
              style={{
                width: "100%", padding: "13px 0", marginTop: 6,
                background: loadingSubmit
                  ? "#a8c8e0"
                  : "linear-gradient(135deg, #2d4a62, #5591c2)",
                color: "white", border: "none", borderRadius: 12,
                fontSize: 14, fontWeight: 700, cursor: loadingSubmit ? "not-allowed" : "pointer",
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
                  Mendaftarkan...
                </>
              ) : "Daftarkan Akun"}
            </button>

            <p style={{ textAlign: "center", fontSize: 11, color: "#8aa6be", marginTop: 14 }}>
              Sudah punya akun?{" "}
              <span
                onClick={() => switchTab("login")}
                style={{ color: "#5591c2", fontWeight: 700, cursor: "pointer" }}
              >
                Masuk di sini
              </span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}