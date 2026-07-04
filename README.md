# 🔒 SecBox — Digital Forensic Toolkit

Web-based digital forensic toolkit. All processing runs client-side — no data ever leaves your browser.

Built with Next.js 16, TypeScript, and Tailwind CSS.

## 🛠 Tools

| # | Tool | Description |
|---|------|-------------|
| 1 | **Hash Calculator** | MD5 · SHA-1 · SHA-256 · SHA-512 for text & files |
| 2 | **String Decoder** | Base64 · Hex · URL Encode · ROT13 · Binary encoder/decoder |
| 3 | **EXIF Extractor** | Image metadata & EXIF parser (camera, GPS, dates) |
| 4 | **JWT Analyzer** | Decode & inspect JWT header + payload |
| 5 | **Timestamp** | Unix ↔ Human readable converter |
| 6 | **Hex Viewer** | File hex dump with offset + ASCII preview |
| 7 | **File Identifier** | Magic bytes detection — 16+ file types |
| 8 | **Entropy Calc** | Shannon entropy analysis with visual scoring |
| — | **📖 Docs** | Full usage documentation for every tool |

## ✨ Features

- 🔒 100% client-side — zero server uploads
- 🎨 Dark terminal-inspired theme
- 📱 Responsive design (mobile + desktop)
- ⚡ Turbopack-powered dev experience
- 📖 Built-in documentation tab
- 🧪 Pure JS MD5 implementation (Web Crypto doesn't support it)

## 🚀 Deploy to Vercel

Click below or use CLI:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

```bash
git clone <your-repo-url>
cd forensic-toolkit
npm install
npx vercel
```

Vercel auto-detects Next.js — no configuration needed.

## 💻 Local Development

```bash
npm install
npm run dev
# → http://localhost:3000
```

## 📂 Test Assets

See `test-assets/` for sample files to test each tool:
- `sample.jpg` — Canon EOS 40D with full EXIF
- `sample.jwt` — HS256 token
- `*.txt` — encoded strings (Base64, Hex, URL, ROT13, Binary)
- `fake.png`, `fake.pdf`, `fake.exe`, `fake.zip` — magic byte tests
- `low_entropy.txt` / `high_entropy.bin` — entropy comparison

## 🏗 Tech Stack

- [Next.js 16](https://nextjs.org/) — App Router
- [TypeScript](https://www.typescriptlang.org/) — strict mode
- [Tailwind CSS 4](https://tailwindcss.com/) — utility-first styling
- Deployed on [Vercel](https://vercel.com)

## 📄 License

MIT — built for educational & professional forensic use.
