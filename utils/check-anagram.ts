export const isAnagram = (source: string, target: string): boolean => {
  if (source.length !== target.length) return false;

  const frequency = new Map<string, number>();

  for (const char of source) {
    frequency.set(char, (frequency.get(char) ?? 0) + 1);
  }

  for (const char of target) {
    const count = frequency.get(char);
    if (count === undefined) return false;

    frequency.set(char, count - 1);
  }

  for (const value of frequency.values()) {
    if (value !== 0) return false;
  }

  return true;
};
