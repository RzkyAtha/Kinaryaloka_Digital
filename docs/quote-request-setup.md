# Setup Fitur Quote Request (Serverless + Resend → Xero)

> **Status:** dokumen ini menjelaskan desain yang belum diimplementasikan di
> codebase ini — tidak ada function `/api/send-quote` saat ini; flow quote
> sekarang berjalan lewat WhatsApp (lihat `src/config/quote.ts`). Jika fitur
> ini diaktifkan kembali, implementasikan sebagai **Cloudflare Worker** atau
> **Pages Function** (deployment sudah pindah dari Vercel ke Cloudflare).

Alur: customer isi form (termasuk **email**) → PDF di-generate di browser →
di-POST ke **Worker route** `/api/send-quote` → kirim email + lampiran PDF
ke **Xero File Inbox** via **Resend**. `reply_to` = email customer. Alamat Xero &
API key **hanya ada di server (env)**, tidak terekspos ke client.

## 1. Resend
1. Daftar di https://resend.com (free tier: 3.000 email/bln, 100/hari).
2. **Verifikasi domain** (mis. `kinaryaloka.com`): menu **Domains → Add Domain**,
   lalu tambahkan DNS record (SPF/DKIM) yang diberikan Resend ke pengelola DNS domain.
   - Tanpa domain terverifikasi, Resend hanya mengizinkan pengiriman dari
     `onboarding@resend.dev` dan hanya ke email pemilik akun (mode uji).
3. Menu **API Keys → Create** → salin API key (dipakai sebagai `RESEND_API_KEY`).
4. Tentukan alamat pengirim di domain terverifikasi, mis. `quote@kinaryaloka.com`
   (dipakai sebagai `QUOTE_FROM_EMAIL`).

## 2. Environment Variables (secrets di Cloudflare Worker)
Set 3 variabel ini sebagai secrets:

| Nama | Contoh nilai | Keterangan |
|---|---|---|
| `RESEND_API_KEY` | `re_xxx...` | API key dari Resend |
| `XERO_INBOX_EMAIL` | `xero.inbox.o22gnn...@xerofiles.com` | Alamat Xero File Inbox tujuan |
| `QUOTE_FROM_EMAIL` | `quote@kinaryaloka.com` | Pengirim (domain terverifikasi di Resend) |

```bash
npx wrangler secret put RESEND_API_KEY
npx wrangler secret put XERO_INBOX_EMAIL
npx wrangler secret put QUOTE_FROM_EMAIL
```

> Jangan taruh nilai ini di kode/`.env` yang ter-commit. Set hanya via
> `wrangler secret` atau dashboard Workers → Settings → Variables and Secrets.

## 3. Deploy
- `npm run deploy` → build Vite (output `dist`) lalu `wrangler deploy`.
- Tambahkan handler `/api/send-quote` di entry Worker (`src/index.ts` atau
  `fetch` handler di `wrangler.jsonc`) saat fitur ini diimplementasikan.

## 4. Uji lokal (opsional)
- Function tidak jalan di `npm run dev`/`npm run preview`. Gunakan:
  ```bash
  npx wrangler dev   # serve assets + Worker secara lokal
  ```
  Set 3 env di atas di file `.dev.vars` lokal (sudah di-gitignore, jangan commit).

## 5. Verifikasi manual fitur
1. Buka situs (hasil deploy atau `wrangler dev`).
2. Section Produk → klik "Pilih Paket Ini".
3. Isi form: **Email**, Nama, WhatsApp, Nama Bisnis wajib; deskripsi kebutuhan wajib.
4. Step 3 → klik **"Kirim Request"**.
5. Cek: muncul "Request Terkirim!" + tombol "Unduh PDF" menghasilkan PDF benar.
6. Cek Xero File Inbox: email masuk dengan lampiran `KNY-Quote-Request-*.pdf`,
   `reply-to` = email customer.
7. Uji fallback: matikan sementara `RESEND_API_KEY` → submit → muncul pesan error +
   tombol "Kirim via WhatsApp".

## Catatan
- Pembuatan Quote harga final dilakukan manual di Xero, lalu dikirim ke email customer.
- Chunk `RequestQuoteModal` besar (~133 KB gzip) karena `jspdf` membawa html2canvas/dompurify,
  namun di-lazy-load (hanya dimuat saat modal dibuka) sehingga tidak membebani initial load.
- Batas payload request Worker (100 MB free tier per-request untuk body upload
  via `request.body`, namun respons/praktis tetap kecil) jauh di atas ukuran
  PDF brief (biasanya <200 KB).
