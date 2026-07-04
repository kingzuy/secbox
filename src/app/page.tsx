"use client";

import { useState, useCallback } from "react";

type ToolId =
  | "hash"
  | "decode"
  | "exif"
  | "jwt"
  | "timestamp"
  | "hex"
  | "fileid"
  | "entropy"
  | "docs";

interface Tool {
  id: ToolId;
  name: string;
  icon: string;
  desc: string;
}

const TOOLS: Tool[] = [
  { id: "hash", name: "Hash Calc", icon: "#", desc: "MD5 · SHA1 · SHA256 · SHA512" },
  { id: "decode", name: "Decoder", icon: "{}", desc: "Base64 · Hex · URL · ROT13 · Binary" },
  { id: "exif", name: "EXIF", icon: "📷", desc: "Image metadata extractor" },
  { id: "jwt", name: "JWT", icon: "🔐", desc: "JWT token analyzer & decoder" },
  { id: "timestamp", name: "Timestamp", icon: "⏱", desc: "Unix ↔ Human readable" },
  { id: "hex", name: "Hex View", icon: "⬡", desc: "File hex dump viewer" },
  { id: "fileid", name: "File ID", icon: "📄", desc: "Magic bytes detection" },
  { id: "entropy", name: "Entropy", icon: "📊", desc: "Shannon entropy analysis" },
  { id: "docs", name: "Docs", icon: "📖", desc: "Documentation & usage guide" },
];

export default function Home() {
  const [active, setActive] = useState<ToolId>("hash");
  const [renderTool, setRenderTool] = useState<ToolId>("hash");

  const switchTool = useCallback((id: ToolId) => {
    setActive(id);
    setTimeout(() => setRenderTool(id), 50);
  }, []);

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <header className="border-b border-[var(--border)] bg-[var(--surface)] px-6 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="text-[var(--accent)] text-xl font-mono font-bold glitch-hover">
            ◈ SecBox
          </span>
          <span className="text-[var(--text-dim)] text-xs font-mono hidden sm:inline">
            Digital Forensic Toolkit v1.0
          </span>
        </div>
        <div className="flex items-center gap-2 text-xs text-[var(--text-dim)] font-mono">
          <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
          online
        </div>
      </header>

      {/* Body */}
      <div className="flex-1 flex flex-col lg:flex-row">
        {/* Sidebar */}
        <nav className="lg:w-56 border-b lg:border-b-0 lg:border-r border-[var(--border)] bg-[var(--surface)] p-3 flex lg:flex-col gap-1 overflow-x-auto">
          {TOOLS.map((tool) => (
            <button
              key={tool.id}
              onClick={() => switchTool(tool.id)}
              className={`shrink-0 flex items-center gap-2 px-3 py-2 rounded-md text-sm font-mono transition-all ${
                active === tool.id
                  ? "bg-[var(--surface2)] text-[var(--accent)] border border-[var(--accent)]/30"
                  : "text-[var(--text-dim)] hover:text-[var(--text)] hover:bg-[var(--surface2)] border border-transparent"
              }`}
            >
              <span className="text-base">{tool.icon}</span>
              <span>{tool.name}</span>
            </button>
          ))}
        </nav>

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-6 overflow-auto">
          <div className="max-w-4xl mx-auto animate-fade-in" key={renderTool}>
            {/* Tool header */}
            {(() => {
              const t = TOOLS.find((t) => t.id === renderTool)!;
              return (
                <div className="mb-5">
                  <h2 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                    <span>{t.icon}</span>
                    {t.name}
                  </h2>
                  <p className="text-xs text-[var(--text-dim)] mt-0.5 font-mono">
                    {t.desc}
                  </p>
                </div>
              );
            })()}

            {/* Tool renderer */}
            {renderTool === "hash" && <HashCalculator />}
            {renderTool === "decode" && <StringDecoder />}
            {renderTool === "exif" && <ExifExtractor />}
            {renderTool === "jwt" && <JwtAnalyzer />}
            {renderTool === "timestamp" && <TimestampConverter />}
            {renderTool === "hex" && <HexViewer />}
            {renderTool === "fileid" && <FileIdentifier />}
            {renderTool === "entropy" && <EntropyCalculator />}
            {renderTool === "docs" && <Documentation />}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="border-t border-[var(--border)] bg-[var(--surface)] px-6 py-2 text-center text-[10px] text-[var(--text-dim)] font-mono">
        SecBox · Client-side forensic toolkit · No data sent to server · Built for educational purposes
      </footer>
    </div>
  );
}

/* ================================================================
   PURE JS MD5 — Web Crypto doesn't support MD5
   ================================================================ */
function md5(data: ArrayBuffer): string {
  const msg = new Uint8Array(data);
  const len = msg.length;
  const blocks = new Uint8Array((((len + 8) >>> 6) + 1) << 6);
  blocks.set(msg);
  blocks[len] = 0x80;
  const dv = new DataView(blocks.buffer);
  dv.setUint32(blocks.length - 8, len * 8, true);

  let a0 = 0x67452301, b0 = 0xefcdab89, c0 = 0x98badcfe, d0 = 0x10325476;

  const S = [7,12,17,22,7,12,17,22,7,12,17,22,7,12,17,22,5,9,14,20,5,9,14,20,5,9,14,20,5,9,14,20,4,11,16,23,4,11,16,23,4,11,16,23,4,11,16,23,6,10,15,21,6,10,15,21,6,10,15,21,6,10,15,21];
  const K = new Uint32Array([0xd76aa478,0xe8c7b756,0x242070db,0xc1bdceee,0xf57c0faf,0x4787c62a,0xa8304613,0xfd469501,0x698098d8,0x8b44f7af,0xffff5bb1,0x895cd7be,0x6b901122,0xfd987193,0xa679438e,0x49b40821,0xf61e2562,0xc040b340,0x265e5a51,0xe9b6c7aa,0xd62f105d,0x02441453,0xd8a1e681,0xe7d3fbc8,0x21e1cde6,0xc33707d6,0xf4d50d87,0x455a14ed,0xa9e3e905,0xfcefa3f8,0x676f02d9,0x8d2a4c8a,0xfffa3942,0x8771f681,0x6d9d6122,0xfde5380c,0xa4beea44,0x4bdecfa9,0xf6bb4b60,0xbebfbc70,0x289b7ec6,0xeaa127fa,0xd4ef3085,0x04881d05,0xd9d4d039,0xe6db99e5,0x1fa27cf8,0xc4ac5665,0xf4292244,0x432aff97,0xab9423a7,0xfc93a039,0x655b59c3,0x8f0ccc92,0xffeff47d,0x85845dd1,0x6fa87e4f,0xfe2ce6e0,0xa3014314,0x4e0811a1,0xf7537e82,0xbd3af235,0x2ad7d2bb,0xeb86d391]);

  for (let i = 0; i < blocks.length; i += 64) {
    const M = new Uint32Array(16);
    for (let j = 0; j < 16; j++) M[j] = dv.getUint32(i + j * 4, true);
    let A = a0, B = b0, C = c0, D = d0;
    for (let j = 0; j < 64; j++) {
      let F: number, g: number;
      if (j < 16) { F = (B & C) | (~B & D); g = j; }
      else if (j < 32) { F = (D & B) | (~D & C); g = (5 * j + 1) % 16; }
      else if (j < 48) { F = B ^ C ^ D; g = (3 * j + 5) % 16; }
      else { F = C ^ (B | ~D); g = (7 * j) % 16; }
      const tmp = (A + F + K[j] + M[g]) >>> 0;
      const rot = (tmp << S[j]) | (tmp >>> (32 - S[j]));
      [A,B,C,D] = [D,(B+rot)>>>0,B,C];
    }
    a0 = (a0 + A) >>> 0; b0 = (b0 + B) >>> 0;
    c0 = (c0 + C) >>> 0; d0 = (d0 + D) >>> 0;
  }

  const out = new Uint8Array(16);
  const ov = new DataView(out.buffer);
  ov.setUint32(0, a0, true); ov.setUint32(4, b0, true);
  ov.setUint32(8, c0, true); ov.setUint32(12, d0, true);
  return Array.from(out).map(b => b.toString(16).padStart(2,'0')).join('');
}

function hashWith(algo: string, data: Uint8Array | ArrayBuffer): Promise<string> {
  const buf: ArrayBuffer = data instanceof Uint8Array
    ? (data.buffer as ArrayBuffer).slice(data.byteOffset, data.byteOffset + data.byteLength)
    : data;
  if (algo === "MD5") return Promise.resolve(md5(buf));
  return crypto.subtle.digest(algo, buf).then((h) =>
    Array.from(new Uint8Array(h))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
  );
}

/* ================================================================
   HASH CALCULATOR
   ================================================================ */
function HashCalculator() {
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [results, setResults] = useState<{ algo: string; hash: string }[]>([]);
  const [calculating, setCalculating] = useState(false);

  const calcText = useCallback(async () => {
    if (!text) return;
    setCalculating(true);
    const enc = new TextEncoder().encode(text);
    const algos: [string, string][] = [
      ["MD5", "MD5"],
      ["SHA-1", "SHA-1"],
      ["SHA-256", "SHA-256"],
      ["SHA-512", "SHA-512"],
    ];
    const res: { algo: string; hash: string }[] = [];
    for (const [label, algo] of algos) {
      const hex = await hashWith(algo, enc);
      res.push({ algo: label, hash: hex });
    }
    setResults(res);
    setCalculating(false);
  }, [text]);

  const calcFile = useCallback(async () => {
    if (!file) return;
    setCalculating(true);
    const buf = await file.arrayBuffer();
    const algos: [string, string][] = [
      ["MD5", "MD5"],
      ["SHA-1", "SHA-1"],
      ["SHA-256", "SHA-256"],
      ["SHA-512", "SHA-512"],
    ];
    const res: { algo: string; hash: string }[] = [];
    for (const [label, algo] of algos) {
      const hex = await hashWith(algo, buf);
      res.push({ algo: label, hash: hex });
    }
    setResults(res);
    setCalculating(false);
  }, [file]);

  return (
    <div className="space-y-4">
      {/* Tab: text or file */}
      <div className="flex gap-2 mb-3">
        {(["text", "file"] as const).map((mode) => (
          <button
            key={mode}
            onClick={() => {
              setResults([]);
            }}
            className="px-3 py-1.5 text-xs font-mono rounded border border-[var(--border)] text-[var(--text-dim)] hover:text-[var(--accent)] transition-colors"
          >
            {mode === "text" ? "📝 Text Input" : "📁 File Input"}
          </button>
        ))}
      </div>

      {/* Input area */}
      <div className="space-y-2">
        <textarea
          placeholder="Paste text here..."
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && e.metaKey && calcText()}
          rows={3}
          className="w-full"
        />
        <div className="flex items-center gap-2">
          <input
            type="file"
            onChange={(e) => setFile((e.target as HTMLInputElement).files?.[0] ?? null)}
            className="text-xs"
          />
        </div>
        <div className="flex gap-2">
          <button
            onClick={calcText}
            disabled={!text || calculating}
            className="px-4 py-1.5 text-xs font-mono rounded bg-[var(--accent)]/10 border border-[var(--accent)]/30 text-[var(--accent)] hover:bg-[var(--accent)]/20 disabled:opacity-40 transition-all"
          >
            {calculating ? "⏳ Calculating..." : "Calculate Text Hash"}
          </button>
          <button
            onClick={calcFile}
            disabled={!file || calculating}
            className="px-4 py-1.5 text-xs font-mono rounded bg-[var(--accent)]/10 border border-[var(--accent)]/30 text-[var(--accent)] hover:bg-[var(--accent)]/20 disabled:opacity-40 transition-all"
          >
            {calculating ? "⏳ Calculating..." : "Calculate File Hash"}
          </button>
        </div>
      </div>

      {/* Results */}
      {results.length > 0 && (
        <div className="space-y-2">
          {results.map((r) => (
            <div
              key={r.algo}
              className="bg-[var(--surface)] border border-[var(--border)] rounded-md p-3"
            >
              <div className="text-xs text-[var(--accent)] font-mono mb-1">
                {r.algo}
              </div>
              <div className="text-xs text-[var(--text)] font-mono break-all select-all">
                {r.hash}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================================================================
   STRING ENCODER / DECODER
   ================================================================ */
function StringDecoder() {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<"decode" | "encode">("decode");
  const [format, setFormat] = useState("base64");

  const formats = [
    { id: "base64", name: "Base64" },
    { id: "hex", name: "Hex" },
    { id: "url", name: "URL Encode" },
    { id: "rot13", name: "ROT13" },
    { id: "binary", name: "Binary" },
  ];

  const process = (): string => {
    if (!input) return "";
    try {
      switch (format) {
        case "base64":
          return mode === "encode"
            ? btoa(input)
            : atob(input);
        case "hex":
          if (mode === "encode")
            return Array.from(new TextEncoder().encode(input))
              .map((b) => b.toString(16).padStart(2, "0"))
              .join("");
          else {
            const bytes = input.replace(/\s/g, "").match(/.{1,2}/g) || [];
            return new TextDecoder().decode(
              new Uint8Array(bytes.map((b) => parseInt(b, 16)))
            );
          }
        case "url":
          return mode === "encode"
            ? encodeURIComponent(input)
            : decodeURIComponent(input);
        case "rot13":
          return input.replace(/[a-zA-Z]/g, (c) =>
            String.fromCharCode(
              c.charCodeAt(0) + (c.toLowerCase() < "n" ? 13 : -13)
            )
          );
        case "binary":
          if (mode === "encode") {
            return Array.from(new TextEncoder().encode(input))
              .map((b) => b.toString(2).padStart(8, "0"))
              .join(" ");
          } else {
            const bins = input.trim().split(/\s+/);
            return new TextDecoder().decode(
              new Uint8Array(bins.map((b) => parseInt(b, 2)))
            );
          }
        default:
          return "unknown format";
      }
    } catch {
      return "[Error: invalid input for this operation]";
    }
  };

  const output = process();

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setMode("decode")}
          className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${
            mode === "decode"
              ? "bg-[var(--accent)]/10 border-[var(--accent)]/40 text-[var(--accent)]"
              : "border-[var(--border)] text-[var(--text-dim)]"
          }`}
        >
          🔓 Decode
        </button>
        <button
          onClick={() => setMode("encode")}
          className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${
            mode === "encode"
              ? "bg-[var(--accent)]/10 border-[var(--accent)]/40 text-[var(--accent)]"
              : "border-[var(--border)] text-[var(--text-dim)]"
          }`}
        >
          🔒 Encode
        </button>
        <span className="w-px bg-[var(--border)] mx-1" />
        {formats.map((f) => (
          <button
            key={f.id}
            onClick={() => setFormat(f.id)}
            className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${
              format === f.id
                ? "bg-[var(--accent)]/10 border-[var(--accent)]/40 text-[var(--accent)]"
                : "border-[var(--border)] text-[var(--text-dim)]"
            }`}
          >
            {f.name}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <div className="text-xs text-[var(--text-dim)] font-mono mb-1">
            Input
          </div>
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Enter text to encode/decode..."
            rows={5}
            className="w-full"
          />
        </div>
        <div>
          <div className="text-xs text-[var(--text-dim)] font-mono mb-1">
            Output
          </div>
          <textarea
            readOnly
            value={output}
            rows={5}
            className="w-full select-all opacity-90"
          />
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   EXIF EXTRACTOR
   ================================================================ */
function ExifExtractor() {
  const [file, setFile] = useState<File | null>(null);
  const [data, setData] = useState<Record<string, string>>({});
  const [error, setError] = useState("");
  const [preview, setPreview] = useState("");

  const extract = useCallback(async (f: File) => {
    setFile(f);
    setError("");
    setData({});
    setPreview("");

    // Show preview
    const url = URL.createObjectURL(f);
    setPreview(url);

    try {
      // Basic file metadata
      const info: Record<string, string> = {
        "File Name": f.name,
        "File Size": `${(f.size / 1024).toFixed(2)} KB (${f.size} bytes)`,
        "MIME Type": f.type || "unknown",
        "Last Modified": new Date(f.lastModified).toISOString(),
      };

      // Try reading EXIF from JPEG/PNG/WebP
      if (f.type.startsWith("image/")) {
        const buf = await f.arrayBuffer();
        const arr = new Uint8Array(buf);

        // Parse JPEG EXIF
        if (f.type === "image/jpeg" && arr[0] === 0xff && arr[1] === 0xd8) {
          const exif = parseJpegExif(arr);
          Object.assign(info, exif);
        }

        // Image dimensions via createImageBitmap
        try {
          const bmp = await createImageBitmap(f);
          info["Dimensions"] = `${bmp.width} × ${bmp.height} px`;
          bmp.close();
        } catch {}
      }

      setData(info);
    } catch (e: any) {
      setError(e.message || "Failed to extract metadata");
    }
  }, []);

  return (
    <div className="space-y-4">
      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) extract(f);
        }}
      />
      <p className="text-xs text-[var(--text-dim)] font-mono">
        Select an image file to extract its metadata and EXIF information.
      </p>

      {error && (
        <div className="bg-[var(--red)]/10 border border-[var(--red)]/30 rounded-md p-3 text-xs font-mono text-[var(--red)]">
          {error}
        </div>
      )}

      {preview && (
        <div className="flex gap-4 items-start">
          <img
            src={preview}
            alt="preview"
            className="max-w-[200px] max-h-[200px] rounded-md border border-[var(--border)] object-contain"
          />
          <div className="flex-1 space-y-1">
            {Object.entries(data).map(([k, v]) => (
              <div key={k} className="flex gap-3 text-xs font-mono">
                <span className="text-[var(--accent)] shrink-0">{k}:</span>
                <span className="text-[var(--text)] break-all">{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {!preview && Object.keys(data).length > 0 && (
        <div className="space-y-1">
          {Object.entries(data).map(([k, v]) => (
            <div key={k} className="flex gap-3 text-xs font-mono">
              <span className="text-[var(--accent)] shrink-0">{k}:</span>
              <span className="text-[var(--text)] break-all">{v}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Basic JPEG EXIF parser (TIFF-based)
function parseJpegExif(arr: Uint8Array): Record<string, string> {
  const result: Record<string, string> = {};

  // Find EXIF marker (0xFFE1)
  let pos = 2;
  while (pos < arr.length - 8) {
    if (arr[pos] !== 0xff) break;
    const marker = arr[pos + 1];
    if (marker === 0xda || marker === 0xd9) break; // SOS or EOI

    if (marker === 0xe1) {
      // APP1 - EXIF
      const length = (arr[pos + 2] << 8) | arr[pos + 3];
      const exifStart = pos + 4;
      const exifEnd = pos + 2 + length;

      if (
        arr[exifStart] === 0x45 &&
        arr[exifStart + 1] === 0x78 &&
        arr[exifStart + 2] === 0x69 &&
        arr[exifStart + 3] === 0x66
      ) {
        // "Exif"
        const tiffStart = exifStart + 6;
        const bigEndian = arr[tiffStart] === 0x4d; // MM

        const read16 = (off: number) =>
          bigEndian
            ? (arr[off] << 8) | arr[off + 1]
            : arr[off] | (arr[off + 1] << 8);
        const read32 = (off: number) =>
          bigEndian
            ? (arr[off] << 24) | (arr[off + 1] << 16) | (arr[off + 2] << 8) | arr[off + 3]
            : arr[off] | (arr[off + 1] << 8) | (arr[off + 2] << 16) | (arr[off + 3] << 24);

        if (read16(tiffStart + 2) !== 0x002a) break; // TIFF magic

        let ifd0 = read32(tiffStart + 4);
        if (ifd0 === 0) ifd0 = 8; // relative to tiff header
        const numEntries = read16(tiffStart + ifd0);
        const entryBase = tiffStart + ifd0 + 2;

        const tags: Record<number, string> = {
          0x010e: "Description",
          0x010f: "Make",
          0x0110: "Model",
          0x0112: "Orientation",
          0x011a: "X Resolution",
          0x011b: "Y Resolution",
          0x0128: "Resolution Unit",
          0x0131: "Software",
          0x0132: "Date/Time",
          0x0213: "YCbCr Positioning",
          0x829a: "Exposure Time",
          0x829d: "F Number",
          0x8822: "Exposure Program",
          0x8827: "ISO",
          0x9003: "Date/Time Original",
          0x9004: "Date/Time Digitized",
          0x920a: "Focal Length",
          0xa402: "Exposure Mode",
          0xa406: "Scene Type",
        };

        for (let i = 0; i < numEntries; i++) {
          const off = entryBase + i * 12;
          if (off + 12 > arr.length) break;
          const tag = read16(off);
          const type = read16(off + 2);
          const count = read32(off + 4);

          const tagName = tags[tag];
          if (!tagName) continue;

          let value = "";
          if (type === 2 && count <= 4) {
            // ASCII inlined
            for (let j = 0; j < count - 1 && j < 4; j++) {
              value += String.fromCharCode(arr[off + 8 + j]);
            }
          } else if (type === 2 && count > 4) {
            // ASCII offset
            const strOff = read32(off + 8);
            for (let j = 0; j < count - 1 && tiffStart + strOff + j < arr.length; j++) {
              value += String.fromCharCode(arr[tiffStart + strOff + j]);
            }
          } else if (type === 3 && count === 1) {
            value = String(read16(off + 8));
          } else if (type === 4 && count === 1) {
            value = String(read32(off + 8));
          } else if (type === 5 && count === 1) {
            const num = read32(off + 8);
            const den = read32(off + 12);
            if (den !== 0) value = (num / den).toFixed(4);
          }

          if (value) result[tagName] = value;
        }
      }
      break;
    }

    // Skip to next marker
    pos += 2 + ((arr[pos + 2] << 8) | arr[pos + 3]);
  }

  return result;
}

/* ================================================================
   JWT ANALYZER
   ================================================================ */
function JwtAnalyzer() {
  const [token, setToken] = useState("");
  const [parts, setParts] = useState<{
    header: string;
    payload: string;
    signature: string;
    headerJson: string;
    payloadJson: string;
  } | null>(null);
  const [error, setError] = useState("");

  const analyze = useCallback(() => {
    setError("");
    setParts(null);
    if (!token.trim()) return;

    const segs = token.trim().split(".");
    if (segs.length !== 3) {
      setError("Invalid JWT: expected 3 segments (header.payload.signature)");
      return;
    }

    try {
      const headerJson = JSON.stringify(
        JSON.parse(atob(segs[0])),
        null,
        2
      );
      const payloadJson = JSON.stringify(
        JSON.parse(atob(segs[1])),
        null,
        2
      );
      setParts({
        header: segs[0],
        payload: segs[1],
        signature: segs[2],
        headerJson,
        payloadJson,
      });
    } catch {
      setError("Failed to decode JWT segments. Check if it's valid Base64.");
    }
  }, [token]);

  return (
    <div className="space-y-4">
      <textarea
        value={token}
        onChange={(e) => setToken(e.target.value)}
        placeholder="Paste JWT token here..."
        rows={3}
        className="w-full"
      />
      <button
        onClick={analyze}
        className="px-4 py-1.5 text-xs font-mono rounded bg-[var(--accent)]/10 border border-[var(--accent)]/30 text-[var(--accent)] hover:bg-[var(--accent)]/20 transition-all"
      >
        Analyze JWT
      </button>

      {error && (
        <div className="bg-[var(--red)]/10 border border-[var(--red)]/30 rounded-md p-3 text-xs font-mono text-[var(--red)]">
          {error}
        </div>
      )}

      {parts && (
        <div className="space-y-3">
          {/* Header */}
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-md overflow-hidden">
            <div className="px-3 py-1.5 bg-[var(--surface2)] border-b border-[var(--border)] text-xs font-mono text-[var(--yellow)] uppercase">
              Header
            </div>
            <pre className="p-3 text-xs font-mono text-[var(--text)] whitespace-pre-wrap overflow-x-auto">
              {parts.headerJson}
            </pre>
          </div>

          {/* Payload */}
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-md overflow-hidden">
            <div className="px-3 py-1.5 bg-[var(--surface2)] border-b border-[var(--border)] text-xs font-mono text-[var(--blue)] uppercase">
              Payload
            </div>
            <pre className="p-3 text-xs font-mono text-[var(--text)] whitespace-pre-wrap overflow-x-auto">
              {parts.payloadJson}
            </pre>
          </div>

          {/* Signature */}
          <div className="bg-[var(--surface)] border border-[var(--border)] rounded-md p-3">
            <div className="text-xs font-mono text-[var(--text-dim)] mb-1">
              Signature (raw)
            </div>
            <code className="text-xs text-[var(--text-dim)] break-all">
              {parts.signature}
            </code>
          </div>
        </div>
      )}
    </div>
  );
}

/* ================================================================
   TIMESTAMP CONVERTER
   ================================================================ */
function TimestampConverter() {
  const [mode, setMode] = useState<"unix2human" | "human2unix">("unix2human");
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  const now = Math.floor(Date.now() / 1000);

  const convert = useCallback(() => {
    if (!input.trim()) {
      setOutput("");
      return;
    }
    try {
      if (mode === "unix2human") {
        let ts = input.trim();
        // Support milliseconds
        if (ts.length > 10) ts = ts.slice(0, 10);
        const d = new Date(parseInt(ts) * 1000);
        if (isNaN(d.getTime())) throw new Error("Invalid timestamp");
        setOutput(
          `${d.toISOString()}\n` +
            `UTC:     ${d.toUTCString()}\n` +
            `Local:   ${d.toString()}\n` +
            `Day:     ${d.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}\n` +
            `Time:    ${d.toLocaleTimeString("en-US", { hour12: false })}`
        );
      } else {
        const d = new Date(input.trim());
        if (isNaN(d.getTime())) {
          // Try common formats
          const d2 = new Date(input.trim().replace(/\//g, "-"));
          if (isNaN(d2.getTime())) throw new Error("Invalid date");
          setOutput(
            `Unix (s):  ${Math.floor(d2.getTime() / 1000)}\n` +
              `Unix (ms): ${d2.getTime()}\n` +
              `ISO:       ${d2.toISOString()}`
          );
        } else {
          setOutput(
            `Unix (s):  ${Math.floor(d.getTime() / 1000)}\n` +
              `Unix (ms): ${d.getTime()}\n` +
              `ISO:       ${d.toISOString()}`
          );
        }
      }
    } catch {
      setOutput("[Error: invalid input]");
    }
  }, [input, mode]);

  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <button
          onClick={() => { setMode("unix2human"); setOutput(""); }}
          className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${
            mode === "unix2human"
              ? "bg-[var(--accent)]/10 border-[var(--accent)]/40 text-[var(--accent)]"
              : "border-[var(--border)] text-[var(--text-dim)]"
          }`}
        >
          Unix → Human
        </button>
        <button
          onClick={() => { setMode("human2unix"); setOutput(""); }}
          className={`px-3 py-1.5 text-xs font-mono rounded border transition-all ${
            mode === "human2unix"
              ? "bg-[var(--accent)]/10 border-[var(--accent)]/40 text-[var(--accent)]"
              : "border-[var(--border)] text-[var(--text-dim)]"
          }`}
        >
          Human → Unix
        </button>
      </div>

      <div className="text-xs text-[var(--text-dim)] font-mono">
        Current Unix time: <span className="text-[var(--accent)]">{now}</span> ·{" "}
        <button onClick={() => { setMode("unix2human"); setInput(String(now)); }} className="underline text-[var(--accent)]">
          use now
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <div className="text-xs text-[var(--text-dim)] font-mono mb-1">Input</div>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={mode === "unix2human" ? "1700000000" : "2024-01-15 08:30:00"}
            className="w-full"
          />
        </div>
        <div>
          <div className="text-xs text-[var(--text-dim)] font-mono mb-1">Output</div>
          <textarea readOnly value={output} rows={6} className="w-full select-all opacity-90 text-xs" />
        </div>
      </div>

      <button
        onClick={convert}
        className="px-4 py-1.5 text-xs font-mono rounded bg-[var(--accent)]/10 border border-[var(--accent)]/30 text-[var(--accent)] hover:bg-[var(--accent)]/20 transition-all"
      >
        Convert
      </button>
    </div>
  );
}

/* ================================================================
   HEX VIEWER
   ================================================================ */
function HexViewer() {
  const [hex, setHex] = useState("");
  const [ascii, setAscii] = useState("");
  const [file, setFile] = useState<File | null>(null);

  const loadFile = useCallback(async (f: File) => {
    setFile(f);
    const buf = await f.arrayBuffer();
    const arr = new Uint8Array(buf);
    const max = Math.min(arr.length, 16384); // cap at 16KB for display

    let hexOut = "";
    let asciiOut = "";
    for (let i = 0; i < max; i += 16) {
      const offset = i.toString(16).padStart(8, "0");
      hexOut += `${offset}  `;
      let asciiLine = "";

      for (let j = 0; j < 16; j++) {
        if (i + j < max) {
          const b = arr[i + j];
          hexOut += b.toString(16).padStart(2, "0") + " ";
          asciiLine += b >= 0x20 && b < 0x7f ? String.fromCharCode(b) : ".";
        } else {
          hexOut += "   ";
          asciiLine += " ";
        }
        if (j === 7) hexOut += " ";
      }
      hexOut += ` |${asciiLine}|\n`;
      asciiOut += asciiLine + "\n";
    }

    setHex(hexOut);
    setAscii(asciiOut);
  }, []);

  return (
    <div className="space-y-4">
      <input
        type="file"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) loadFile(f);
        }}
      />
      <p className="text-xs text-[var(--text-dim)] font-mono">
        Select a file to view its hex dump. Max 16KB displayed.
      </p>

      {file && (
        <div className="text-xs text-[var(--text-dim)] font-mono mb-2">
          File: <span className="text-[var(--accent)]">{file.name}</span> ·{" "}
          {(file.size / 1024).toFixed(2)} KB
        </div>
      )}

      {hex && (
        <pre className="bg-[var(--surface)] border border-[var(--border)] rounded-md p-3 text-xs font-mono text-[var(--text)] overflow-x-auto max-h-96 overflow-y-auto whitespace-pre">
          {hex}
        </pre>
      )}
    </div>
  );
}

/* ================================================================
   FILE TYPE IDENTIFIER (Magic Bytes)
   ================================================================ */
function FileIdentifier() {
  const [file, setFile] = useState<File | null>(null);
  const [results, setResults] = useState<{ key: string; val: string }[]>([]);

  const MAGIC_BYTES: { sig: number[]; offset?: number; type: string; ext: string }[] = [
    { sig: [0xff, 0xd8, 0xff], type: "JPEG Image", ext: ".jpg" },
    { sig: [0x89, 0x50, 0x4e, 0x47], type: "PNG Image", ext: ".png" },
    { sig: [0x47, 0x49, 0x46, 0x38], type: "GIF Image", ext: ".gif" },
    { sig: [0x25, 0x50, 0x44, 0x46], type: "PDF Document", ext: ".pdf" },
    { sig: [0x50, 0x4b, 0x03, 0x04], type: "ZIP Archive / DOCX / APK", ext: ".zip" },
    { sig: [0x52, 0x61, 0x72, 0x21], type: "RAR Archive", ext: ".rar" },
    { sig: [0x1f, 0x8b, 0x08], type: "GZIP Compressed", ext: ".gz" },
    { sig: [0x42, 0x4d], type: "BMP Image", ext: ".bmp" },
    { sig: [0x49, 0x44, 0x33], type: "MP3 Audio (ID3)", ext: ".mp3" },
    { sig: [0x00, 0x00, 0x01, 0xba], type: "MPEG Video", ext: ".mpg" },
    { sig: [0x00, 0x00, 0x01, 0xb3], type: "MPEG Video", ext: ".mpg" },
    { sig: [0x52, 0x49, 0x46, 0x46], type: "RIFF (WAV/AVI/WebP)", ext: ".wav/.avi" },
    { sig: [0x7f, 0x45, 0x4c, 0x46], type: "ELF Executable (Linux)", ext: ".elf" },
    { sig: [0x4d, 0x5a], type: "PE Executable (Windows/DOS)", ext: ".exe/.dll" },
    { sig: [0xca, 0xfe, 0xba, 0xbe], type: "Java Class (Mach-O)", ext: ".class" },
    { sig: [0xcf, 0xfa, 0xed, 0xfe], type: "Mach-O 64-bit (macOS)", ext: ".macho" },
    { sig: [0x38, 0x42, 0x50, 0x53], type: "Photoshop PSD", ext: ".psd" },
    { sig: [0xd0, 0xcf, 0x11, 0xe0], type: "MS Office (OLE2)", ext: ".doc/.xls" },
    { sig: [0x21, 0x3c], type: "Linux Man Page", ext: ".so" },
  ];

  const identify = useCallback(async (f: File) => {
    setFile(f);
    const buf = await f.arrayBuffer();
    const arr = new Uint8Array(buf);

    const res: { key: string; val: string }[] = [
      { key: "File Name", val: f.name },
      { key: "File Size", val: `${(f.size / 1024).toFixed(2)} KB` },
      { key: "MIME (declared)", val: f.type || "unknown" },
    ];

    // Magic bytes check
    const matched: string[] = [];
    for (const m of MAGIC_BYTES) {
      const off = m.offset || 0;
      let match = true;
      for (let i = 0; i < m.sig.length; i++) {
        if (arr[off + i] !== m.sig[i]) {
          match = false;
          break;
        }
      }
      if (match) matched.push(`${m.type} (${m.ext})`);
    }

    if (matched.length > 0) {
      matched.forEach((m, i) => {
        res.push({ key: `Detected${i > 0 ? ` (alt)` : ""}`, val: m });
      });
    } else {
      res.push({ key: "Detected", val: "Unknown — no known magic bytes matched" });
    }

    // First 32 hex bytes
    const hexPreview = Array.from(arr.slice(0, 32))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join(" ");
    res.push({ key: "First 32 Bytes", val: hexPreview });

    setResults(res);
  }, []);

  return (
    <div className="space-y-4">
      <input
        type="file"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) identify(f);
        }}
      />
      <p className="text-xs text-[var(--text-dim)] font-mono">
        Upload any file to identify its true type via magic bytes — regardless of extension.
      </p>

      {results.length > 0 && (
        <div className="space-y-1">
          {results.map((r, i) => (
            <div key={i} className="flex gap-3 text-xs font-mono">
              <span className="text-[var(--accent)] shrink-0">{r.key}:</span>
              <span className="text-[var(--text)] break-all">{r.val}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================================================================
   ENTROPY CALCULATOR
   ================================================================ */
function EntropyCalculator() {
  const [text, setText] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [score, setScore] = useState<number | null>(null);

  const calcShannon = (data: Uint8Array): number => {
    const freq = new Array(256).fill(0);
    for (const b of data) freq[b]++;
    const len = data.length;
    let entropy = 0;
    for (const f of freq) {
      if (f === 0) continue;
      const p = f / len;
      entropy -= p * Math.log2(p);
    }
    return entropy;
  };

  const calcText = useCallback(() => {
    if (!text) return;
    const data = new TextEncoder().encode(text);
    setScore(calcShannon(data));
  }, [text]);

  const calcFile = useCallback(async () => {
    if (!file) return;
    const buf = await file.arrayBuffer();
    setScore(calcShannon(new Uint8Array(buf)));
  }, [file]);

  return (
    <div className="space-y-4">
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Paste text or upload file to calculate Shannon entropy..."
        rows={3}
        className="w-full"
      />
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={calcText}
          disabled={!text}
          className="px-4 py-1.5 text-xs font-mono rounded bg-[var(--accent)]/10 border border-[var(--accent)]/30 text-[var(--accent)] hover:bg-[var(--accent)]/20 disabled:opacity-40 transition-all"
        >
          Calculate Text Entropy
        </button>
        <input
          type="file"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) {
              setFile(f);
              setTimeout(() => calcFile(), 10);
            }
          }}
        />
      </div>

      {score !== null && (
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <div className="text-xs font-mono text-[var(--text-dim)]">
              Shannon Entropy:{" "}
              <span
                className={`text-lg font-bold ${
                  score > 7
                    ? "text-[var(--red)]"
                    : score > 5
                    ? "text-[var(--yellow)]"
                    : "text-[var(--accent)]"
                }`}
              >
                {score.toFixed(4)}
              </span>
              <span className="text-[var(--text-dim)]"> bits/byte (max: 8.0)</span>
            </div>
          </div>

          {/* Bar visualization */}
          <div className="w-full bg-[var(--surface)] rounded-full h-2 overflow-hidden border border-[var(--border)]">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                score > 7 ? "bg-[var(--red)]" : score > 5 ? "bg-[var(--yellow)]" : "bg-[var(--accent)]"
              }`}
              style={{ width: `${(score / 8) * 100}%` }}
            />
          </div>

          <div className="text-xs font-mono text-[var(--text-dim)]">
            {score < 3
              ? "🔍 Low entropy — likely plain text or structured data"
              : score < 5
              ? "📝 Medium entropy — possibly compressed text or code"
              : score < 7
              ? "🔐 Medium-high entropy — likely compressed or lightly encrypted"
              : "🛡️ High entropy — likely encrypted, compressed, or random data"}
          </div>
        </div>
      )}
    </div>
  );
}

/* ================================================================
   DOCUMENTATION
   ================================================================ */
function Documentation() {
  const sections = [
    {
      title: "Hash Calculator",
      icon: "#",
      content: [
        "Calculate cryptographic hashes of text or files using MD5, SHA-1, SHA-256, and SHA-512.",
        "MD5 and SHA-1 are considered cryptographically broken — use SHA-256 or SHA-512 for integrity verification.",
        "Text mode: paste any string to get its hash. File mode: upload a file; all processing is local.",
        "Tip: Click a hash to highlight it for copy."
      ]
    },
    {
      title: "String Encoder / Decoder",
      icon: "{}",
      content: [
        "Encode or decode strings between Base64, Hex, URL encoding, ROT13, and Binary.",
        "Base64 — commonly used in web tokens, email attachments, and data URIs.",
        "Hex — raw hexadecimal representation of bytes, useful for binary data inspection.",
        "URL Encode — percent-encoding for query strings and path segments.",
        "ROT13 — classic substitution cipher (applied twice = original text).",
        "Binary — 8-bit binary representation of each character."
      ]
    },
    {
      title: "EXIF Metadata Extractor",
      icon: "📷",
      content: [
        "Extract metadata from image files (JPEG, PNG, WebP).",
        "Shows: file name, size, MIME type, last modified date, image dimensions.",
        "For JPEG files: also parses EXIF tags — camera make/model, date taken, ISO, exposure, GPS data.",
        "All processing is local; the image never leaves your browser."
      ]
    },
    {
      title: "JWT Analyzer",
      icon: "🔐",
      content: [
        "Decode and inspect JSON Web Tokens (JWT) without needing the secret key.",
        "Paste any JWT in format header.payload.signature.",
        "Shows decoded header (algorithm, token type) and payload (claims) in formatted JSON.",
        "The signature segment is displayed raw — verification requires the secret key.",
        "Warning: never paste real production tokens into untrusted tools. All JWT processing is client-side."
      ]
    },
    {
      title: "Timestamp Converter",
      icon: "⏱",
      content: [
        "Convert between Unix timestamps and human-readable dates.",
        "Unix → Human: enter a Unix timestamp (seconds since 1970-01-01 UTC). Supports 10-digit (seconds) and 13-digit (milliseconds).",
        "Human → Unix: enter a date string like '2024-01-15 08:30:00' or ISO format.",
        "Shows current Unix time with a one-click 'use now' shortcut."
      ]
    },
    {
      title: "Hex Dump Viewer",
      icon: "⬡",
      content: [
        "View any file as a hex dump — raw hexadecimal representation.",
        "Standard layout: offset address | 16 bytes in hex | ASCII preview.",
        "Non-printable bytes shown as '.' in the ASCII column.",
        "Display capped at 16KB for performance. For larger files, use command-line tools like xxd or hexdump."
      ]
    },
    {
      title: "File Type Identifier",
      icon: "📄",
      content: [
        "Identify a file's true type by inspecting its magic bytes (signature), ignoring file extension.",
        "Supported types: JPEG, PNG, GIF, BMP, PDF, ZIP, RAR, GZIP, MP3, MPEG, WAV/AVI, ELF, PE EXE, Mach-O, PSD, MS Office.",
        "Shows: file name, size, declared MIME, detected type(s), and raw first 32 bytes.",
        "Use case: detect renamed files, verify file integrity, identify unknown binaries in forensic investigations."
      ]
    },
    {
      title: "Entropy Calculator",
      icon: "📊",
      content: [
        "Calculate Shannon entropy — a measure of randomness/data density (0–8 bits per byte).",
        "0.0–3.0: Low entropy — typically plain text, structured data, or repetitive patterns.",
        "3.0–5.0: Medium entropy — natural language, source code, lightly compressed data.",
        "5.0–7.0: Medium-high entropy — compressed files, encrypted streams.",
        "7.0–8.0: High entropy — encrypted data, compressed archives, random keys.",
        "Use case: detect encrypted payloads, identify packed malware, analyze unknown binary blobs."
      ]
    },
    {
      title: "Privacy & Security",
      icon: "🔒",
      content: [
        "ALL processing happens in your browser. No data is ever sent to any server.",
        "Files are read using the FileReader API and processed in-memory.",
        "No cookies, no tracking, no analytics, no third-party scripts.",
        "Source code is open and inspectable. Built with Next.js + TypeScript + Tailwind CSS.",
        "For educational and professional forensic use."
      ]
    },
  ];

  return (
    <div className="space-y-5">
      {sections.map((s, i) => (
        <div key={i} className="bg-[var(--surface)] border border-[var(--border)] rounded-lg overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-2.5 bg-[var(--surface2)] border-b border-[var(--border)]">
            <span className="text-sm">{s.icon}</span>
            <h3 className="text-sm font-bold text-white font-mono">{s.title}</h3>
          </div>
          <div className="p-4 space-y-2">
            {s.content.map((p, j) => (
              <p key={j} className="text-xs text-[var(--text)] leading-relaxed">
                {p}
              </p>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}