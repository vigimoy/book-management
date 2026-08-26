/* ============================================================================
 * TUGAS 2 — Buat penyimpanan data buku
 * File: src/data/books.ts
 * ============================================================================
 *
 * KONTEKS
 * Aplikasi ini belum memakai database. Data buku disimpan dalam sebuah array di
 * memori, artinya isinya hilang setiap kali program berhenti. Itu wajar untuk
 * latihan ini — fokusnya di tipe data, bukan persistensi.
 * ========================================================================== */

import { Book } from '../types';

// Array penyimpanan — diberi anotasi tipe EKSPLISIT: Book[].
// Artinya: "array ini hanya boleh berisi objek yang berbentuk Book".
// Kalau seseorang mencoba memasukkan { title: "X" } tanpa author atau
// publicationYear, compiler akan menolak sebelum program dijalankan.
export const books: Book[] = [];

/*
 * Kenapa array kosong?
 * Data disimpan di memori, bukan database. Isinya hilang saat program berhenti.
 *
 * Kenapa di-export?
 * Supaya file lain (bookManager.ts) bisa mengakses array yang sama.
 * Karena books adalah object (array), import di file lain membawa referensi
 * ke array yang sama — bukan copy. Jadi push() di bookManager.ts memodifikasi
 * array ini, bukan membuat array baru.
 */
