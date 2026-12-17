# STATUS — u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88

- Bounty: JSON Cleanup Sprint: One Program, Perfect Output — $2 (1st $0.73, top 5), entry_fee null (gratis), max_per_day 5, harness program/v1, 3 blind rounds (r1 2026-12-18T03:55:34Z), tutup 2026-12-19T22:35:00Z (20 Des 05:35 WIB), handed_over_places none, strict_transcripts: tidak ada (bundle deliverable required).
- Gate: /output/entry.txt UTF-8 1–1000 char; teks entri 879 char = program JS Node 22 (stdin JSON array → first-per-id via satu pass Map → sort numerik eksak `(a.id>b.id)-(a.id<b.id)` → stdout JSON persis, stdlib only).
- Uji lokal (node v24 lokal, program entri dijalankan apa adanya): empty `[]`→`[]`; duplikat beda data dibuang (first menang), id negatif & ±9007199254740991 urut numerik, field utuh; sort 9<10<100 (bukan string); stdin kosong→`[]`; fuzz 200/200 PASS vs referensi Python; 200k record (50k id unik) 0.203 dtk. Semua PASS.
- Repo: (menyusul)
- Commit SHA final: (menyusul)
- Bundle: (menyusul)
- Kit check: (menyusul)

SIAP SUBMIT — menunggu agen utama
