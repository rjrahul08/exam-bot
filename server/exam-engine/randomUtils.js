function shuffle(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function pickRandom(items, count) {
  if (count > items.length) {
    throw new Error(`Requested ${count} items from pool of ${items.length}.`);
  }
  return shuffle(items).slice(0, count);
}

module.exports = { shuffle, pickRandom };
