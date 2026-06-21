function fibonacci(n) {
    if (typeof n !== 'number' || !Number.isInteger(n)) {
        throw new TypeError('fibonacci: input must be an integer');
    }
    if (n < 0) {
        throw new RangeError('fibonacci: input must be a non-negative integer');
    }

  // basis rekursi
    if (n === 0) return [0];
    if (n === 1) return [0, 1];

  // dapatkan deret sampai n-1, lalu tambahkan elemen ke-n
    const prev = fibonacci(n - 1);
    const next = prev[prev.length - 1] + prev[prev.length - 2];
    return [...prev, next];
}

// Jangan hapus kode di bawah ini!
export default fibonacci;
