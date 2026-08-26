/* ============================================================================
 * 1 — Definisikan tipe data `Book`
 * File: src/types/index.ts
 * ============================================================================
 *
 * KONTEKS
 * Sebelum menulis logika apa pun, tentukan dulu "bentuk" datanya. Di TypeScript,
 * mendefinisikan tipe di awal membuat compiler bisa menjaga kita: salah ketik
 * nama properti atau salah tipe data akan ketahuan sebelum program dijalankan,
 * bukan setelah error di hadapan pengguna.
 * ========================================================================== */

export type Book = {
  title: string; // judul buku — selalu teks
  author: string; // nama penulis — selalu teks
  publicationYear: number; // tahun terbit — ANGKA, bukan teks
};

/*
 * Kenapa publicationYear bertipe number, bukan string?
 *
 * Tahun adalah kuantitas numerik. Dengan number kita bisa:
 *   - membandingkan    → book.publicationYear > 2000
 *   - mengurutkan      → books.sort((a, b) => a.publicationYear - b.publicationYear)
 *   - menghitung selisih → new Date().getFullYear() - book.publicationYear
 *
 * Kalau disimpan string, kita harus parseInt() setiap kali mau operasi numerik.
 * Tipe data harus mencerminkan SIFAT nilainya, bukan tampilannya di layar.
 */
