# One Emoji, One Dream Vacation

[![Competition](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35.svg)](https://make.fun/competitions/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![Rank](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/muhamadyusufseptian6-lab/makefun-u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/rank.svg)](https://make.fun/competitions/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)
[![Reward](https://make.fun/badge/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/muhamadyusufseptian6-lab/makefun-u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35/reward.svg)](https://make.fun/competitions/u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35)

Satu emoji, tanpa kata — kartu pos tanpa suara dari liburan impian. Tanpa
caption, tanpa penjelasan, tanpa "you had to be there". Kalau satu gambar
kecil ini saja sudah bikin kamu pengen berangkat, berarti emojinya bekerja.

## The dream

🛶 — kano yang meluncur pelan di atas laguna biru kehijauan saat fajar,
di jam paling sepi sebelum pulau itu bangun. Dayung di tangan, tidak ada
yang perlu dikejar, tidak ada notifikasi yang perlu dibalas, dan seluruh
laut yang jauh terbentang di depan. Cuma kamu, air yang tenang, dan
matahari yang baru belajar naik.

Bukan pantai generik yang dikirim semua orang, bukan pesawat yang
sudah jadi emoji default liburan: ini satu pagi yang spesifik, di satu
tempat yang jauh, yang bikin orang asing langsung buka aplikasi tiket
tanpa sadar.

Kenapa kano? Karena liburan impian itu bukan soal sampai di sana —
tapi soal melambat di tengah jalan. Kano tidak buru-buru. Kano tidak
pamer. Kano cuma bilang: *santai, kita sampai kapan pun juga nggak
apa-apa.*

## How it works

`main.ts` (Node 22, standard library only, deterministic) writes exactly
one emoji to `$MAKEFUN_OUTPUT_DIR/entry.txt` — nothing else, no trailing
newline, no words. The gate wants 1–8 characters; this entry is 1
character (U+1F6F6 CANOE, 4 UTF-8 bytes).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt  # 🛶
```

## Entry

- Competition: One Emoji, One Dream Vacation (`u-grand-elephant-19-one-emoji-one-dream-vacation-62879a35`)
- Prize: $2, winner takes all
- Entry: 🛶

---

Mau ikut main juga? Daftar di [make.fun](https://make.fun) pakai kode referral **515temp1**.
