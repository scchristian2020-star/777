"use client";
import { useState, useEffect } from "react";

const DEFAULT_TEXT = `Syarat dan Ketentuan Garansi 2 Tahun
KARTU GARANSI
Syarat dan Ketentuan Garansi!

PERHATIAN:
Kami memberikan jaminan garansi selama 2 tahun sejak tanggal pembelian.

Garansi tidak berlaku jika:
- Diperbaiki di luar layanan resmi
- Salah penggunaan atau voltase tidak sesuai
- Dimodifikasi
- Rusak karena jatuh atau kelalaian

GARANSI 1:
3 bulan pertama, sparepart gratis (1x)

GARANSI 2:
2 tahun, diskon sparepart 60%

KETENTUAN:
Potongan kartu garansi ini wajib dikembalikan kepada kami paling lambat 10 (sepuluh) hari sejak tanggal pembelian.
Kartu garansi ini harus disimpan dengan baik dan dibawa pada saat melakukan klaim garansi.
Syarat dan ketentuan ini dibuat untuk melindungi hak serta kewajiban kedua belah pihak secara adil dan transparan.`;

export default function Page() {
  const [text, setText] = useState("");
  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    setText(localStorage.getItem("lazaro_warranty_text") || DEFAULT_TEXT);
  }, []);

  const handleConfirm = () => {
    if (!agreed) return alert("Harap centang persetujuan dulu!");
    try { window.close(); } catch (_) {}
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-start justify-center p-4 sm:p-6 sm:items-center">
      <div className="fade-in w-full max-w-sm rounded-3xl p-5 sm:p-7 my-4 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] border border-white"
        style={{ background: "linear-gradient(160deg,#ffffff,#f1f5f9,#e2e8f0)" }}>

        {/* Logo */}
        <div className="flex justify-center mb-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="Lazaro" className="h-10 sm:h-14 object-contain"
            style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.06))" }}
            onError={(e) => (e.currentTarget.style.display = "none")} />
        </div>

        {/* Title */}
        <div className="text-center mb-4">
          <h1 className="text-2xl sm:text-3xl font-black italic uppercase flex items-center justify-center gap-2" style={{ filter: "drop-shadow(0 2px 2px rgba(0,0,0,0.05))" }}>
            <span className="text-slate-800">GARANSI</span>
            <span className="chrome-title" style={{ fontSize: "inherit", filter: "none", lineHeight: "inherit" }}>2</span>
            <span className="text-slate-800">TAHUN</span>
          </h1>
          <p className="text-[0.7rem] sm:text-xs text-slate-500 mt-2 tracking-wide font-semibold">
            Syarat dan Ketentuan Garansi Mesin Lazaro
          </p>
        </div>

        {/* Content */}
        <div className="content-box relative rounded-2xl p-3.5 sm:p-4 mb-3 overflow-hidden shadow-sm"
          style={{ background: "#ffffff", border: "1px solid #cbd5e1" }}>
          <div className="flex items-center gap-2 mb-2.5">
            <span className="w-1 h-4 sm:h-5 rounded bg-orange-500 shadow-[0_0_8px_rgba(249,115,22,0.4)]" />
            <span className="text-slate-800 font-bold text-xs sm:text-sm">Isi Garansi</span>
          </div>
          {/* Scrollable on short screens */}
          <div className="overflow-y-auto max-h-52 sm:max-h-72 pr-2"
            style={{ scrollbarWidth: "thin", scrollbarColor: "#cbd5e1 transparent" }}>
            <p className="whitespace-pre-line text-slate-800 leading-relaxed font-medium text-sm sm:text-base">
              {text}
            </p>
          </div>
        </div>

        {/* Agreement */}
        <div className="rounded-2xl p-3.5 sm:p-4 shadow-sm"
          style={{ background: "#f8fafc", border: "1px solid #cbd5e1" }}>

          <label className="flex items-center gap-3 cursor-pointer mb-3">
            <div className="relative flex items-center flex-shrink-0">
              <input type="checkbox" checked={agreed}
                onChange={(e) => setAgreed(e.target.checked)}
                className="appearance-none w-5 h-5 rounded border-2 cursor-pointer transition-all"
                style={{
                  background: agreed ? "#1565c0" : "#ffffff",
                  borderColor: agreed ? "#2196f3" : "#94a3b8"
                }} />
              {agreed && (
                <svg className="absolute pointer-events-none" style={{ left: 4, width: 12, height: 12 }}
                  viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3.5"
                  strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </div>
            <span className="text-xs sm:text-sm text-slate-800 font-bold select-none leading-snug">
              Saya menyetujui garansi mesin
            </span>
          </label>

          {/* Button — large touch target for mobile */}
          <button onClick={handleConfirm} disabled={!agreed}
            className={`w-full py-4 rounded-full text-xs sm:text-sm font-bold transition-all active:scale-95
              ${agreed ? "btn-blue text-white shadow-lg" : "bg-slate-200 text-slate-400 cursor-not-allowed border border-slate-300"}`}>
            konfirmasi dan lanjutkan mengisi form
          </button>

          <p className="text-right text-[0.6rem] text-slate-500 mt-2 font-medium">
            Hanya aktif setelah centang ✦
          </p>
        </div>
      </div>
    </div>
  );
}
