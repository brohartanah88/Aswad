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

## Revisi 3 (VO Khairul)
- VO asal: assets/vo/vo-original.m4a (42.9 s). Dipakai: assets/vo/vo.m4a (highpass 80 Hz + loudnorm -16 LUFS),
  mula pada media 0.74 s → suara bermula 0.30 s dalam video.
- Tiada transkrip ASR (model Whisper tak boleh dimuat turun di sini). Scene dipadankan dengan skrip guna jeda
  (silencedetect -30 dB): Kosong 3 bulan 4.77 · Penat layan 8.69 · Serah pada saya 15.98 · Saya uruskan 17.46 ·
  Kondo 26.77 · Saya Khairul 33.03 · WhatsApp 35.64 · nombor 37.19.
- Video kini 43.0 s: hook 0–4.6 · loss 4.6–8.5 · pain 8.5–15.8 · solve 15.8–26.5 · area 26.5–32.6 · CTA 32.6–43.0.
  Footage diperlahankan (0.4–0.7x) untuk tampung scene lebih panjang. Baris "Anda duduk rumah…" dibuang (VO dah sebut).
- SFX diperlahankan ~50% bawah VO; tick senarai kawasan dibuang.
- Diukur pada MP4 akhir: -15.5 LUFS, peak -1.1 dBFS; jeda 4.04 s & 35.13 s jatuh tepat pada potongan scene.
- Renders: renders/Sewa-Shah-Alam-FBAds-VO-9x16.mp4, renders/Sewa-Shah-Alam-FBAds-VO-4x5.mp4

## Revisi 4 (logo)
- Logo kecil: tanpa latar, kanan bawah (right 110 px, top 1210 px), lebar 118 px, drop-shadow navy supaya terbaca atas footage cerah.

## Cover & caption
- cover/cover.html → cover/Sewa-Shah-Alam-Cover-4x5.(png|jpg), cover/Sewa-Shah-Alam-Cover-9x16.(png|jpg) (Playwright screenshot, ?tall = 9:16).
- CAPTION.md: 2 versi primary text + headline + description + mesej WhatsApp.
