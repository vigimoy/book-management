/* ============================================================================
 * 4 — Uji implementasimu
 * File: src/main.ts  (entry point aplikasi)
 * ============================================================================
 *
 * File inilah yang dijalankan Node saat kamu mengetik `npm run dev`.
 * Anggap file ini sebagai "ruang uji": tempat memanggil fungsi-fungsi yang sudah
 * kamu buat dan memastikan hasilnya sesuai harapan.
 * ========================================================================== */

import { addBook, listBooks, searchBook } from './functions/bookManager';


console.log('Book Management Application - Week 6');
console.log('=====================================');

// ────────────────────────────────────────────────────────────────────────────
// TES 1: listBooks() saat daftar masih kosong
// Harapan: "Belum ada buku dalam koleksi."
// ────────────────────────────────────────────────────────────────────────────
console.log('\n--- Tes 1: listBooks() saat daftar kosong ---');
listBooks();

// ────────────────────────────────────────────────────────────────────────────
// TES 2: addBook() — menambahkan tiga buku
// Harapan: konfirmasi untuk setiap buku yang ditambahkan
// ────────────────────────────────────────────────────────────────────────────
console.log('\n--- Tes 2: addBook() — menambahkan tiga buku ---');
addBook({ title: 'Clean Code', author: 'Robert C. Martin', publicationYear: 2008 });
addBook({ title: 'The Pragmatic Programmer', author: 'Andrew Hunt', publicationYear: 1999 });
addBook({ title: 'Refactoring', author: 'Martin Fowler', publicationYear: 2018 });

// ────────────────────────────────────────────────────────────────────────────
// TES 3: listBooks() setelah buku ditambahkan
// Harapan: daftar berisi tiga buku dengan format yang rapi
// ────────────────────────────────────────────────────────────────────────────
console.log('\n--- Tes 3: listBooks() setelah ada buku ---');
listBooks();

// ────────────────────────────────────────────────────────────────────────────
// TES 4: searchBook("clean") — keyword cocok (case-insensitive)
// Harapan: menampilkan "Clean Code"
// ────────────────────────────────────────────────────────────────────────────
console.log('\n--- Tes 4: searchBook("clean") — ketemu ---');
searchBook('clean');

// ────────────────────────────────────────────────────────────────────────────
// TES 5: searchBook("refactor") — keyword cocok sebagian
// Harapan: menampilkan "Refactoring"
// ────────────────────────────────────────────────────────────────────────────
console.log('\n--- Tes 5: searchBook("refactor") — ketemu ---');
searchBook('refactor');

// ────────────────────────────────────────────────────────────────────────────
// TES 6: searchBook("xyz") — keyword tidak cocok
// Harapan: "Buku dengan judul "xyz" tidak ditemukan."
// ────────────────────────────────────────────────────────────────────────────
console.log('\n--- Tes 6: searchBook("xyz") — tidak ketemu ---');
searchBook('xyz');

// ────────────────────────────────────────────────────────────────────────────
// TES 7: searchBook() — tanpa argumen
// Harapan: menampilkan seluruh daftar buku (sama seperti listBooks)
// ────────────────────────────────────────────────────────────────────────────
console.log('\n--- Tes 7: searchBook() — tanpa argumen, tampilkan semua ---');
searchBook();

console.log('\n=====================================');
console.log('Semua tes selesai.');
