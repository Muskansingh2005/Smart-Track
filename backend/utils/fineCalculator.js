function calcFine(dueDate, returnDate, perDay = 5) {
  if (!dueDate || !returnDate) return 0;
  const oneDay = 24 * 60 * 60 * 1000;
  // difference in days (positive if returnDate after dueDate)
  const diff = Math.ceil((returnDate - dueDate) / oneDay);
  return diff > 0 ? diff * perDay : 0;
}

module.exports = { calcFine };
