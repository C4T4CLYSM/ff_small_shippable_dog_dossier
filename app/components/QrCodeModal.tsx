"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import QRCode from "qrcode";

type Props = {
  url: string;
  dogName: string;
  label: string;
  photo?: string | null;
  onClose: () => void;
};

// High error correction keeps the code readable when a tag gets scratched or dirty
const QR_OPTIONS = { errorCorrectionLevel: "H" as const, margin: 2, color: { dark: "#1E293B", light: "#FFFFFF" } };

export default function QrCodeModal({ url, dogName, label, photo, onClose }: Props) {
  const [png, setPng] = useState<string | null>(null);
  const [svg, setSvg] = useState<string | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    QRCode.toDataURL(url, { ...QR_OPTIONS, width: 1024 }).then(setPng);
    QRCode.toString(url, { ...QR_OPTIONS, type: "svg" }).then(setSvg);
  }, [url]);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      document.body.classList.remove("qr-printing");
    };
  }, [onClose]);

  const fileBase = `${dogName}-${label}-qr`.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

  function download(href: string, ext: string) {
    const a = document.createElement("a");
    a.href = href;
    a.download = `${fileBase}.${ext}`;
    a.click();
  }

  function downloadSvg() {
    if (!svg) return;
    const blobUrl = URL.createObjectURL(new Blob([svg], { type: "image/svg+xml" }));
    download(blobUrl, "svg");
    setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
  }

  function printCard() {
    document.body.classList.add("qr-printing");
    window.print();
    document.body.classList.remove("qr-printing");
  }

  return createPortal(
    <div
      id="qr-modal"
      role="dialog"
      aria-modal="true"
      aria-label={`QR code for ${dogName}`}
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-navy/80 p-4 print:static print:bg-white print:p-0"
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}
    >
      <div className="w-full max-w-[420px] rounded-2xl bg-cream p-6 shadow-2xl print:max-w-none print:rounded-none print:bg-white print:p-0 print:shadow-none">
        <div className="mb-4 flex items-start justify-between gap-4 print:hidden">
          <div>
            <h2 className="font-heading text-[1.2rem] font-extrabold text-navy">QR code</h2>
            <p className="text-[0.85rem] text-slate">{label}</p>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close"
            className="rounded-lg px-2 text-[1.4rem] leading-none text-slate transition hover:text-navy"
          >
            ×
          </button>
        </div>

        {/* Printable card */}
        <div className="mx-auto w-full max-w-[300px] rounded-2xl border border-navy/15 bg-white p-5 text-center print:mt-10 print:max-w-[3.5in] print:border-navy/40">
          {photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={photo} alt="" className="mx-auto mb-3 h-16 w-16 rounded-full object-cover object-[center_30%]" />
          )}
          <p className="font-heading text-[1.05rem] font-extrabold text-navy">Scan for {dogName}&apos;s info</p>
          {png ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={png} alt={`QR code linking to ${dogName}'s profile`} className="mx-auto mt-3 aspect-square w-full max-w-[220px]" />
          ) : (
            <div className="mx-auto mt-3 aspect-square w-full max-w-[220px] animate-pulse rounded-lg bg-navy/5" />
          )}
          <p className="mt-2 font-heading text-[0.75rem] font-bold uppercase tracking-[0.14em] text-slate">Dog Dossier</p>
        </div>

        <div className="mt-5 grid grid-cols-3 gap-2 print:hidden">
          <button onClick={() => png && download(png, "png")} disabled={!png}
            className="rounded-lg bg-orange px-3 py-2.5 font-heading text-[0.85rem] font-bold text-cream transition hover:bg-orange-dark disabled:opacity-40">
            PNG
          </button>
          <button onClick={downloadSvg} disabled={!svg}
            className="rounded-lg bg-orange px-3 py-2.5 font-heading text-[0.85rem] font-bold text-cream transition hover:bg-orange-dark disabled:opacity-40">
            SVG
          </button>
          <button onClick={printCard} disabled={!png}
            className="rounded-lg bg-navy px-3 py-2.5 font-heading text-[0.85rem] font-bold text-cream transition hover:bg-navy/90 disabled:opacity-40">
            Print card
          </button>
        </div>

        <p className="mt-4 text-[0.8rem] leading-relaxed text-slate print:hidden">
          <strong className="text-navy">PNG</strong> works for most uses. <strong className="text-navy">SVG</strong> is best for engraving or professional printing.
          For collar tags, keep the code at least 2&nbsp;cm (¾&nbsp;in) wide. Anyone who scans it sees exactly what this link shows, so choose its sections carefully.
        </p>
      </div>
    </div>,
    document.body
  );
}
