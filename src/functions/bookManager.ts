/* ============================================================================
 * 3 — Implementasikan fungsi-fungsi manajemen buku
 * File: src/functions/bookManager.ts
 * ============================================================================
 *
 * Di sinilah logika aplikasi berada. Ada tiga fungsi yang harus dibuat.
 * Kerjakan SATU PER SATU dan uji lewat `src/main.ts` setiap kali satu fungsi
 * selesai. Jangan tulis ketiganya sekaligus lalu baru dijalankan — kalau ada
 * error, kamu akan sulit menebak fungsi mana penyebabnya.
 *
 * Sebelum mulai, import apa yang kamu butuhkan dari file sebelumnya:
 * - Tipe `Book` ada di `../types`
 * - Array `books` ada di `../data/books`
 * ========================================================================== */

import { Book } from '../types';
import { books } from '../data/books';


/* ----------------------------------------------------------------------------
 * FUNGSI 1 — addBook
 * ----------------------------------------------------------------------------
 * TUJUAN
 * Menambahkan satu buku baru ke dalam koleksi.
 * -------------------------------------------------------------------------- */

/**
 * Menambahkan satu buku ke array `books` dan menampilkan konfirmasi.
 *
 * @param book — objek bertipe Book yang akan ditambahkan
 * @returns void — fungsi ini tidak mengembalikan apa-apa
 */
export function addBook(book: Book): void {
  books.push(book);
  console.log(`Buku "${book.title}" berhasil ditambahkan.`);
}


/* ----------------------------------------------------------------------------
 * FUNGSI 2 — listBooks
 * ----------------------------------------------------------------------------
 * TUJUAN
 * Menampilkan seluruh buku yang tersimpan.
 *
 * CONTOH OUTPUT YANG DIHARAPKAN
 *   Daftar Buku:
 *   1. Clean Code - Robert C. Martin (2008)
 *   2. The Pragmatic Programmer - Andrew Hunt (1999)
 * -------------------------------------------------------------------------- */

/**
 * Menampilkan semua buku dalam format yang mudah dibaca.
 * Jika daftar kosong, tampilkan pesan yang jelas — bukan output kosong.
 *
 * @returns void
 */
export function listBooks(): void {
  // Edge case: daftar masih kosong.
  // Jangan biarkan output kosong — kasih pesan yang informatif.
  if (books.length === 0) {
    console.log('Belum ada buku dalam koleksi.');
    return;
  }

  console.log('Daftar Buku:');
  books.forEach((book, index) => {
    // index mulai dari 0, tapi tampilan mulai dari 1
    console.log(`${index + 1}. ${book.title} - ${book.author} (${book.publicationYear})`);
  });
}


/* ----------------------------------------------------------------------------
 * FUNGSI 3 — searchBook
 * ----------------------------------------------------------------------------
 * TUJUAN
 * Mencari buku berdasarkan judul. Ini bagian paling menantang di assignment ini,
 * karena parameternya OPSIONAL.
 *
 * CONTOH OUTPUT YANG DIHARAPKAN
 *   searchBook("clean") -> Hasil pencarian "clean": Clean Code - Robert C. Martin (2008)
 *   searchBook("xyz")   -> Buku dengan judul "xyz" tidak ditemukan.
 *   searchBook()        -> (menampilkan seluruh daftar buku)
 * -------------------------------------------------------------------------- */

/**
 * Mencari buku berdasarkan judul (case-insensitive, pencarian parsial).
 *
 * Tiga kasus yang ditangani:
 * 1. title diberikan dan ketemu    → tampilkan buku yang cocok
 * 2. title diberikan tapi tidak ada → tampilkan pesan tidak ditemukan
 * 3. title tidak diberikan          → tampilkan seluruh daftar (panggil listBooks)
 *
 * @param title — kata kunci pencarian (opsional, pakai ?)
 * @returns void
 */
export function searchBook(title?: string): void {
  // Kasus 3: parameter tidak diberikan (title === undefined).
  // Tampilkan seluruh daftar buku.
  if (title === undefined) {
    listBooks();
    return;
  }

  // Filter buku yang judulnya mengandung keyword (case-insensitive).
  // toLowerCase() di kedua sisi supaya "clean" cocok dengan "Clean Code".
  const results = books.filter(book =>
    book.title.toLowerCase().includes(title.toLowerCase())
  );

  // Kasus 2: ada keyword tapi tidak ada yang cocok.
  if (results.length === 0) {
    console.log(`Buku dengan judul "${title}" tidak ditemukan.`);
    return;
  }

  // Kasus 1: ada keyword dan ketemu — tampilkan setiap hasil.
  results.forEach(book => {
    console.log(`Hasil pencarian "${title}": ${book.title} - ${book.author} (${book.publicationYear})`);
  });
}


/* ----------------------------------------------------------------------------
 * Jangan lupa
 * Ketiga fungsi di atas dipakai dari `src/main.ts`, jadi semuanya harus
 * di-`export`.
 * -------------------------------------------------------------------------- */
