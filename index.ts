import { isAnagram } from "./utils/check-anagram.ts";
const anagrams = [
  ["rat", "car"],
  ["listen", "silent"],
  ["anagram", "nagaram"],
  ["aaaa", "aaab"],
];

for (const [source, target] of anagrams) {
  console.log({
    source,
    target,
    isAnagram: isAnagram(source, target),
  });
}
