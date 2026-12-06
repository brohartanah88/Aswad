# REVIEW — Sewa Shah Alam FB Ads (owner acquisition)

## Output
- renders/Sewa-Shah-Alam-FBAds-Navy-9x16.mp4 — Reels / Stories (1080x1920, 30 s)
- renders/Sewa-Shah-Alam-FBAds-Navy-4x5.mp4 — Feed (1080x1350, crop y 230–1580)
(renders/ di-gitignore; render semula: `npm run render`, kemudian crop dengan
`ffmpeg -i in.mp4 -vf "crop=1080:1350:0:230" -c:a copy out.mp4`)

## Struktur (Hook → Pain → Solution → Proof kawasan → CTA)
0.0 Rumah anda masih kosong? · 3.2 Kosong 3 bulan = -RM4,500 · 7.0 Penat urus sendiri? (3 masalah)
11.8 Serah pada saya → 5 servis A–Z · 19.0 Kawasan + jenis rumah · 23.6 CTA WhatsApp

## Perlu disemak oleh Khairul sebelum run ads
- Senarai kawasan (Seksyen 7, 13, U13, i-City, Setia Alam, Bukit Jelutong, Kota Kemuning, Alam Impian).
- 5 servis (gambar/video, iklan FB/TikTok/portal, tapis tenant, viewing, perjanjian & serah kunci) — buang yang tak buat.
- "Tekan butang WhatsApp di bawah" sesuai untuk objektif Click-to-WhatsApp / Messages.
- Footage ialah unit Menara U2 (B-roll sahaja).

## Diukur
- `hyperframes check`: 0 error. Amaran dikekalkan: SFX bertindih (sengaja), safe-zone TikTok/YouTube (sasaran FB/IG).
- Audio: mean -12.8 dB, peak -1.0 dB. Tiada muzik — tambah audio dalam Ads Manager / Reels kalau mahu.

## Revisi 2 (navy + logo)
- Palet emerald → navy #0F2147 (panel, scrim, latar CTA); emas & butang WhatsApp hijau kekal.
- Logo Bro Hartanah: assets/brand/bro-hartanah-white.png (dari JPG asal, latar dibuang, huruf putih, pintu emas).
  Bug kecil kiri bawah (y 1180) 0.6–23.6 s; logo besar di CTA sebelah kad gambar.
- Amaran baru dikekalkan: nested_structure_needs_subcomposition (#bug) — hanya paparan Studio.
