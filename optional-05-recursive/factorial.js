function factorial(n) {
    if (typeof n !== 'number' || !Number.isInteger(n)) {
        throw new TypeError('factorial: input must be an integer');
    }
    if (n < 0) {
        throw new RangeError('factorial: input must be a non-negative integer');
    }

  // basis rekursi
    if (n === 0 || n === 1) return 1;

  // langkah rekursif
    return n * factorial(n - 1);
}

// Jangan hapus kode di bawah ini!
export default factorial;
