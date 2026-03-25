import { useState, useRef, useEffect } from "react";

const INITIAL_MENU = {
  "Śniadania": ["Jajka w różnych formach", "Kanapki", "Kiełbasy", "Parówki"],
  "Owoce": ["Jabłka", "Pomarańcza", "Banany"],
  "Przekąski": ["Sałatki", "Bublik", "Pistacja"],
  "Picia": ["Kawa", "Herbata"],
  "Obiady": ["Ziemniaki", "Frytki", "Ryba", "Mięso w panierce"],
  "Zupy": ["Rosół", "Pomidorowa"],
  "Desery": ["Baton Grześiek", "Toffi", "Kinder Bueno", "Ptasie Mleczko"],
  "Kolacja": ["Naleśniki (od 18:00)", "Gofry (od 18:00)", "Płatki", "Kanapki"],
};

const CATEGORY_ICONS = {
  "Śniadania": "🍳",
  "Owoce": "🍎",
  "Przekąski": "🥨",
  "Picia": "☕",
  "Obiady": "🍽️",
  "Zupy": "🥣",
  "Desery": "🍫",
  "Kolacja": "🌙",
};

const PALETTE = [
  { bg: "#FFEDDB", accent: "#FF6B2C", text: "#5C2E00" },
  { bg: "#E8F5E9", accent: "#43A047", text: "#1B5E20" },
  { bg: "#FFF3E0", accent: "#FB8C00", text: "#E65100" },
  { bg: "#E3F2FD", accent: "#1E88E5", text: "#0D47A1" },
  { bg: "#FCE4EC", accent: "#E91E63", text: "#880E4F" },
  { bg: "#F3E5F5", accent: "#8E24AA", text: "#4A148C" },
  { bg: "#FFF8E1", accent: "#FFC107", text: "#6D4C00" },
  { bg: "#E0F7FA", accent: "#00ACC1", text: "#004D40" },
];

const SettingsPanel = ({ show, onClose, phoneNumber, onSavePhone, senderName, onSaveName }) => {
  const [phone, setPhone] = useState(phoneNumber);
  const [name, setName] = useState(senderName);
  useEffect(() => { setPhone(phoneNumber); }, [phoneNumber]);
  useEffect(() => { setName(senderName); }, [senderName]);
  if (!show) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 200,
      background: "rgba(0,0,0,0.7)", backdropFilter: "blur(10px)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20,
    }}>
      <div style={{
        background: "#1a1a2e", borderRadius: 24, padding: "32px 28px",
        width: "100%", maxWidth: 380,
        border: "1px solid rgba(255,255,255,0.08)",
        boxShadow: "0 30px 80px rgba(0,0,0,0.5)",
        animation: "fadeIn 0.3s ease",
      }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <h2 style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 22, fontWeight: 700, color: "#fff", margin: 0 }}>⚙️ Ustawienia</h2>
          <button onClick={onClose} style={{
            background: "rgba(255,255,255,0.1)", border: "none", color: "#fff",
            width: 32, height: 32, borderRadius: "50%", cursor: "pointer", fontSize: 16,
          }}>✕</button>
        </div>
        <label style={{ display: "block", fontSize: 12, textTransform: "uppercase", letterSpacing: 1.5, color: "rgba(255,255,255,0.4)", marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>Twoje imię (kto zamawia)</label>
        <input value={name} onChange={e => setName(e.target.value)} placeholder="np. Mama, Tata, Babcia..."
          style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "14px 16px", color: "#fff", fontSize: 16, fontFamily: "'DM Sans', sans-serif", outline: "none", marginBottom: 24, boxSizing: "border-box" }} />
        <label style={{ display: "block", fontSize: 12, textTransform: "uppercase", letterSpacing: 1.5, color: "rgba(255,255,255,0.4)", marginBottom: 8, fontFamily: "'DM Sans', sans-serif" }}>Numer WhatsApp Szefa Kuchni</label>
        <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="+48 123 456 789" type="tel"
          style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)", borderRadius: 12, padding: "14px 16px", color: "#fff", fontSize: 16, fontFamily: "'DM Sans', sans-serif", outline: "none", marginBottom: 8, boxSizing: "border-box" }} />
        <p style={{ fontSize: 12, color: "rgba(255,255,255,0.3)", marginBottom: 28, fontFamily: "'DM Sans', sans-serif", lineHeight: 1.5 }}>
          Wpisz numer z kodem kraju (np. +48 dla Polski). Zamówienia będą wysyłane na WhatsApp.
        </p>
        <button onClick={() => { onSavePhone(phone); onSaveName(name); onClose(); }}
          style={{ width: "100%", background: "#FF6B2C", border: "none", color: "#fff", borderRadius: 14, padding: "16px", cursor: "pointer", fontFamily: "'Fredoka', sans-serif", fontSize: 17, fontWeight: 600, boxShadow: "0 8px 24px rgba(255,107,44,0.3)" }}>
          Zapisz
        </button>
      </div>
    </div>
  );
};

const OrderTicket = ({ orders, onClear, onSend, phoneSet }) => {
  const totalItems = Object.values(orders).flat().length;
  if (totalItems === 0) return null;
  return (
    <div style={{
      position: "fixed", bottom: 24, right: 24, left: 24, zIndex: 100,
      background: "#1a1a2e", color: "#fff", borderRadius: 20,
      padding: "20px 24px", maxWidth: 380, marginLeft: "auto",
      boxShadow: "0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.08)",
      fontFamily: "'DM Sans', sans-serif",
      animation: "slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
        <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: -0.5 }}>🧾 Zamówienie</span>
        <span style={{ fontSize: 13, opacity: 0.5 }}>{totalItems} pozycji</span>
      </div>
      <div style={{ maxHeight: 200, overflowY: "auto", paddingRight: 4 }}>
        {Object.entries(orders).map(([cat, items]) =>
          items.length > 0 && (
            <div key={cat} style={{ marginBottom: 10 }}>
              <div style={{ fontSize: 11, textTransform: "uppercase", opacity: 0.5, letterSpacing: 1.5, marginBottom: 4 }}>{cat}</div>
              {items.map((item, i) => (
                <div key={i} style={{ fontSize: 14, padding: "3px 0", opacity: 0.9 }}>• {item}</div>
              ))}
            </div>
          )
        )}
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,0.1)", marginTop: 12, paddingTop: 12, display: "flex", gap: 8 }}>
        <button onClick={onClear} style={{
          flex: 1, background: "rgba(255,255,255,0.08)", border: "none",
          color: "rgba(255,255,255,0.6)", padding: "12px",
          borderRadius: 12, fontWeight: 600, fontSize: 14, cursor: "pointer",
          fontFamily: "'Fredoka', sans-serif",
        }}>Wyczyść</button>
        <button onClick={onSend} style={{
          flex: 2, background: "#25D366", border: "none", color: "#fff",
          padding: "12px", borderRadius: 12, fontWeight: 600, fontSize: 14,
          cursor: "pointer", fontFamily: "'Fredoka', sans-serif",
          boxShadow: "0 6px 20px rgba(37,211,102,0.3)",
          display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
        }}>
          <span style={{ fontSize: 18 }}>📲</span>
          {phoneSet ? "Wyślij na WhatsApp" : "Ustaw numer najpierw"}
        </button>
      </div>
    </div>
  );
};

const SentConfirmation = ({ show, onClose }) => {
  if (!show) return null;
  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 300,
      background: "rgba(0,0,0,0.6)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
    }} onClick={onClose}>
      <div style={{
        background: "#1a1a2e", borderRadius: 24, padding: "40px 32px",
        textAlign: "center", animation: "fadeIn 0.3s ease",
        border: "1px solid rgba(255,255,255,0.08)",
      }}>
        <div style={{ fontSize: 64, marginBottom: 16, animation: "pulse 1s ease-in-out" }}>✅</div>
        <div style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 22, fontWeight: 700, color: "#fff", marginBottom: 8 }}>Zamówienie wysłane!</div>
        <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 14, color: "rgba(255,255,255,0.5)" }}>Szef Kuchni Elmo dostanie je na WhatsApp</div>
      </div>
    </div>
  );
};

export default function MenuElmo() {
  const [menu, setMenu] = useState(() => {
    try { const s = localStorage.getItem("elmo-menu"); return s ? JSON.parse(s) : INITIAL_MENU; } catch { return INITIAL_MENU; }
  });
  const [editingCategory, setEditingCategory] = useState(null);
  const [newItemText, setNewItemText] = useState("");
  const [newCategoryName, setNewCategoryName] = useState("");
  const [showAddCategory, setShowAddCategory] = useState(false);
  const [orders, setOrders] = useState({});
  const [orderMode, setOrderMode] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [editItemText, setEditItemText] = useState("");
  const [showSettings, setShowSettings] = useState(false);
  const [showSent, setShowSent] = useState(false);
  const [phoneNumber, setPhoneNumber] = useState(() => {
    try { return localStorage.getItem("elmo-phone") || ""; } catch { return ""; }
  });
  const [senderName, setSenderName] = useState(() => {
    try { return localStorage.getItem("elmo-sender") || ""; } catch { return ""; }
  });
  const inputRef = useRef(null);

  useEffect(() => { try { localStorage.setItem("elmo-menu", JSON.stringify(menu)); } catch {} }, [menu]);
  useEffect(() => { try { localStorage.setItem("elmo-phone", phoneNumber); } catch {} }, [phoneNumber]);
  useEffect(() => { try { localStorage.setItem("elmo-sender", senderName); } catch {} }, [senderName]);

  const categories = Object.keys(menu);

  const addItem = (category) => {
    if (!newItemText.trim()) return;
    setMenu(prev => ({ ...prev, [category]: [...prev[category], newItemText.trim()] }));
    setNewItemText("");
    inputRef.current?.focus();
  };

  const removeItem = (category, index) => {
    setMenu(prev => ({ ...prev, [category]: prev[category].filter((_, i) => i !== index) }));
  };

  const addCategory = () => {
    if (!newCategoryName.trim() || menu[newCategoryName.trim()]) return;
    setMenu(prev => ({ ...prev, [newCategoryName.trim()]: [] }));
    setNewCategoryName("");
    setShowAddCategory(false);
  };

  const removeCategory = (cat) => {
    setMenu(prev => { const c = { ...prev }; delete c[cat]; return c; });
    if (editingCategory === cat) setEditingCategory(null);
  };

  const toggleOrder = (category, item) => {
    setOrders(prev => {
      const catOrders = prev[category] || [];
      if (catOrders.includes(item)) return { ...prev, [category]: catOrders.filter(i => i !== item) };
      return { ...prev, [category]: [...catOrders, item] };
    });
  };

  const startEditItem = (category, index, text) => {
    setEditingItem({ category, index });
    setEditItemText(text);
  };

  const saveEditItem = () => {
    if (!editingItem || !editItemText.trim()) return;
    setMenu(prev => ({
      ...prev,
      [editingItem.category]: prev[editingItem.category].map((item, i) =>
        i === editingItem.index ? editItemText.trim() : item
      )
    }));
    setEditingItem(null);
    setEditItemText("");
  };

  const buildOrderMessage = () => {
    const now = new Date();
    const time = now.toLocaleTimeString("pl-PL", { hour: "2-digit", minute: "2-digit" });
    const date = now.toLocaleDateString("pl-PL");
    let msg = `🧾 *ZAMÓWIENIE Z MENU ELMO*\n📅 ${date} o ${time}\n`;
    if (senderName) msg += `👤 Od: ${senderName}\n`;
    msg += `\n`;
    Object.entries(orders).forEach(([cat, items]) => {
      if (items.length > 0) {
        const icon = CATEGORY_ICONS[cat] || "📌";
        msg += `${icon} *${cat}*\n`;
        items.forEach(item => { msg += `   • ${item}\n`; });
        msg += `\n`;
      }
    });
    const total = Object.values(orders).flat().length;
    msg += `📋 Razem: ${total} pozycji\n\n_Smacznego! 👨‍🍳_`;
    return msg;
  };

  const sendOrder = () => {
    if (!phoneNumber) { setShowSettings(true); return; }
    const message = buildOrderMessage();
    const cleanPhone = phoneNumber.replace(/[\s\-()]/g, "");
    window.open(`https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`, "_blank");
    setShowSent(true);
    setTimeout(() => { setShowSent(false); setOrders({}); }, 2500);
  };

  return (
    <div style={{
      minHeight: "100vh",
      background: "linear-gradient(160deg, #0f0c29 0%, #1a1a3e 40%, #24243e 100%)",
      fontFamily: "'DM Sans', sans-serif", position: "relative", overflow: "hidden",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Fredoka:wght@400;500;600;700&display=swap');
        @keyframes slideUp { from { transform: translateY(40px); opacity: 0; } to { transform: translateY(0); opacity: 1; } }
        @keyframes fadeIn { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
        @keyframes float { 0%, 100% { transform: translateY(0) rotate(0deg); } 50% { transform: translateY(-10px) rotate(2deg); } }
        @keyframes pulse { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.05); } }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 3px; }
      `}</style>

      <div style={{ position: "absolute", top: -100, right: -100, width: 400, height: 400, borderRadius: "50%", background: "radial-gradient(circle, rgba(255,107,44,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />
      <div style={{ position: "absolute", bottom: -150, left: -100, width: 500, height: 500, borderRadius: "50%", background: "radial-gradient(circle, rgba(30,136,229,0.06) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* Header */}
      <div style={{ padding: "40px 24px 24px", textAlign: "center", position: "relative" }}>
        <button onClick={() => setShowSettings(true)} style={{
          position: "absolute", top: 20, right: 20,
          background: "rgba(255,255,255,0.08)", border: "none",
          color: "rgba(255,255,255,0.5)", width: 40, height: 40,
          borderRadius: 12, cursor: "pointer", fontSize: 18,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}>⚙️</button>

        <div style={{ fontSize: 48, marginBottom: 4, animation: "float 3s ease-in-out infinite" }}>👨‍🍳</div>
        <h1 style={{
          fontFamily: "'Fredoka', sans-serif", fontSize: 38, fontWeight: 700,
          background: "linear-gradient(135deg, #FF6B2C, #FFB74D, #FF6B2C)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent",
          letterSpacing: -1, marginBottom: 6,
        }}>Menu Elmo</h1>
        <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 14, fontWeight: 500, letterSpacing: 2, textTransform: "uppercase" }}>
          Restauracja Szefa Kuchni Elmo
        </p>

        <div style={{ marginTop: 20, display: "flex", justifyContent: "center", gap: 8 }}>
          <button onClick={() => setOrderMode(false)} style={{
            padding: "10px 22px", borderRadius: 12, border: "none",
            fontFamily: "'Fredoka', sans-serif", fontSize: 14, fontWeight: 600,
            cursor: "pointer", transition: "all 0.2s",
            background: !orderMode ? "#FF6B2C" : "rgba(255,255,255,0.08)",
            color: !orderMode ? "#fff" : "rgba(255,255,255,0.5)",
          }}>✏️ Edytuj Menu</button>
          <button onClick={() => setOrderMode(true)} style={{
            padding: "10px 22px", borderRadius: 12, border: "none",
            fontFamily: "'Fredoka', sans-serif", fontSize: 14, fontWeight: 600,
            cursor: "pointer", transition: "all 0.2s",
            background: orderMode ? "#25D366" : "rgba(255,255,255,0.08)",
            color: orderMode ? "#fff" : "rgba(255,255,255,0.5)",
          }}>🛒 Zamów</button>
        </div>

        {orderMode && (
          <div style={{ marginTop: 12, display: "flex", alignItems: "center", justifyContent: "center", gap: 6 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: phoneNumber ? "#25D366" : "#FF6B2C" }} />
            <span style={{ fontSize: 12, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Sans', sans-serif" }}>
              {phoneNumber ? `WhatsApp: ...${phoneNumber.slice(-4)}` : "Ustaw numer w ⚙️ ustawieniach"}
            </span>
          </div>
        )}
      </div>

      {/* Categories */}
      <div style={{
        padding: "8px 16px 160px", display: "grid",
        gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
        gap: 16, maxWidth: 800, margin: "0 auto",
      }}>
        {categories.map((cat, catIdx) => {
          const color = PALETTE[catIdx % PALETTE.length];
          const icon = CATEGORY_ICONS[cat] || "📌";
          const isEditing = editingCategory === cat;
          return (
            <div key={cat} style={{
              background: "rgba(255,255,255,0.04)", backdropFilter: "blur(20px)",
              borderRadius: 20, border: "1px solid rgba(255,255,255,0.06)",
              overflow: "hidden", animation: `fadeIn 0.4s ease ${catIdx * 0.05}s both`,
            }}>
              <div style={{
                background: `linear-gradient(135deg, ${color.accent}22, ${color.accent}11)`,
                padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between",
                borderBottom: `1px solid ${color.accent}15`,
              }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <span style={{ fontSize: 26 }}>{icon}</span>
                  <span style={{ fontFamily: "'Fredoka', sans-serif", fontSize: 20, fontWeight: 600, color: color.accent }}>{cat}</span>
                </div>
                {!orderMode && (
                  <div style={{ display: "flex", gap: 6 }}>
                    <button onClick={() => setEditingCategory(isEditing ? null : cat)} style={{
                      background: isEditing ? color.accent : "rgba(255,255,255,0.08)",
                      border: "none", color: isEditing ? "#fff" : "rgba(255,255,255,0.5)",
                      width: 32, height: 32, borderRadius: 10, cursor: "pointer", fontSize: 14,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>{isEditing ? "✓" : "✏️"}</button>
                    <button onClick={() => removeCategory(cat)} style={{
                      background: "rgba(255,80,80,0.1)", border: "none", color: "rgba(255,80,80,0.6)",
                      width: 32, height: 32, borderRadius: 10, cursor: "pointer", fontSize: 14,
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>🗑️</button>
                  </div>
                )}
              </div>
              <div style={{ padding: "12px 16px" }}>
                {menu[cat].map((item, itemIdx) => {
                  const isOrdered = (orders[cat] || []).includes(item);
                  const isEditingThis = editingItem?.category === cat && editingItem?.index === itemIdx;
                  return (
                    <div key={itemIdx} style={{
                      display: "flex", alignItems: "center", gap: 10,
                      padding: "10px 12px", marginBottom: 6, borderRadius: 12,
                      background: isOrdered ? `${color.accent}20` : "rgba(255,255,255,0.03)",
                      border: isOrdered ? `1px solid ${color.accent}40` : "1px solid transparent",
                      cursor: orderMode ? "pointer" : "default", transition: "all 0.2s",
                    }} onClick={() => orderMode && toggleOrder(cat, item)}>
                      {orderMode && (
                        <div style={{
                          width: 22, height: 22, borderRadius: 7,
                          border: `2px solid ${isOrdered ? color.accent : "rgba(255,255,255,0.2)"}`,
                          background: isOrdered ? color.accent : "transparent",
                          display: "flex", alignItems: "center", justifyContent: "center",
                          flexShrink: 0, transition: "all 0.2s", fontSize: 12, color: "#fff",
                        }}>{isOrdered && "✓"}</div>
                      )}
                      {isEditingThis ? (
                        <div style={{ display: "flex", flex: 1, gap: 6 }}>
                          <input value={editItemText} onChange={e => setEditItemText(e.target.value)}
                            onKeyDown={e => e.key === "Enter" && saveEditItem()} autoFocus
                            style={{ flex: 1, background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.2)", borderRadius: 8, padding: "6px 10px", color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none" }} />
                          <button onClick={saveEditItem} style={{ background: color.accent, border: "none", color: "#fff", borderRadius: 8, padding: "6px 12px", cursor: "pointer", fontFamily: "inherit", fontSize: 13, fontWeight: 600 }}>OK</button>
                        </div>
                      ) : (
                        <>
                          <span style={{ color: "rgba(255,255,255,0.8)", fontSize: 15, fontWeight: 500, flex: 1 }}>{item}</span>
                          {isEditing && (
                            <div style={{ display: "flex", gap: 4 }}>
                              <button onClick={() => startEditItem(cat, itemIdx, item)} style={{ background: "rgba(255,255,255,0.08)", border: "none", color: "rgba(255,255,255,0.4)", width: 26, height: 26, borderRadius: 7, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>✏️</button>
                              <button onClick={() => removeItem(cat, itemIdx)} style={{ background: "rgba(255,80,80,0.1)", border: "none", color: "rgba(255,80,80,0.5)", width: 26, height: 26, borderRadius: 7, cursor: "pointer", fontSize: 12, display: "flex", alignItems: "center", justifyContent: "center" }}>✕</button>
                            </div>
                          )}
                        </>
                      )}
                    </div>
                  );
                })}
                {isEditing && (
                  <div style={{ display: "flex", gap: 8, marginTop: 8, animation: "fadeIn 0.3s ease" }}>
                    <input ref={inputRef} value={newItemText} onChange={e => setNewItemText(e.target.value)}
                      onKeyDown={e => e.key === "Enter" && addItem(cat)} placeholder="Dodaj nowe danie..."
                      style={{ flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: "10px 14px", color: "#fff", fontSize: 14, fontFamily: "inherit", outline: "none" }} />
                    <button onClick={() => addItem(cat)} style={{ background: color.accent, border: "none", color: "#fff", borderRadius: 10, padding: "10px 16px", fontFamily: "'Fredoka', sans-serif", fontSize: 14, fontWeight: 600, cursor: "pointer", whiteSpace: "nowrap" }}>+ Dodaj</button>
                  </div>
                )}
                {menu[cat].length === 0 && (
                  <div style={{ textAlign: "center", padding: 20, color: "rgba(255,255,255,0.25)", fontSize: 14 }}>Brak dań — kliknij ✏️ aby dodać!</div>
                )}
              </div>
            </div>
          );
        })}

        {!orderMode && (
          <div style={{ borderRadius: 20, border: "2px dashed rgba(255,255,255,0.1)", display: "flex", alignItems: "center", justifyContent: "center", minHeight: 120, animation: "fadeIn 0.4s ease 0.3s both" }}>
            {showAddCategory ? (
              <div style={{ display: "flex", flexDirection: "column", gap: 10, padding: 24, width: "100%" }}>
                <input value={newCategoryName} onChange={e => setNewCategoryName(e.target.value)}
                  onKeyDown={e => e.key === "Enter" && addCategory()}
                  placeholder="Nazwa kategorii..." autoFocus
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 12, padding: "12px 16px", color: "#fff", fontSize: 16, fontFamily: "'Fredoka', sans-serif", outline: "none", textAlign: "center" }} />
                <div style={{ display: "flex", gap: 8 }}>
                  <button onClick={addCategory} style={{ flex: 1, background: "#FF6B2C", border: "none", color: "#fff", borderRadius: 12, padding: "12px", cursor: "pointer", fontFamily: "'Fredoka', sans-serif", fontSize: 15, fontWeight: 600 }}>Dodaj</button>
                  <button onClick={() => { setShowAddCategory(false); setNewCategoryName(""); }} style={{ flex: 1, background: "rgba(255,255,255,0.08)", border: "none", color: "rgba(255,255,255,0.5)", borderRadius: 12, padding: "12px", cursor: "pointer", fontFamily: "'Fredoka', sans-serif", fontSize: 15 }}>Anuluj</button>
                </div>
              </div>
            ) : (
              <button onClick={() => setShowAddCategory(true)} style={{ background: "none", border: "none", color: "rgba(255,255,255,0.25)", cursor: "pointer", fontFamily: "'Fredoka', sans-serif", fontSize: 16, fontWeight: 500, padding: 24 }}>+ Dodaj nową kategorię</button>
            )}
          </div>
        )}
      </div>

      {orderMode && <OrderTicket orders={orders} onClear={() => setOrders({})} onSend={sendOrder} phoneSet={!!phoneNumber} />}
      <SettingsPanel show={showSettings} onClose={() => setShowSettings(false)} phoneNumber={phoneNumber} onSavePhone={setPhoneNumber} senderName={senderName} onSaveName={setSenderName} />
      <SentConfirmation show={showSent} onClose={() => setShowSent(false)} />
    </div>
  );
}
