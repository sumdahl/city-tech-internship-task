## Logic and Approach of anagram checker

The function checks wether two source and target strings are anagram of each.

1. first it checks if two lengths are same, if not it returns early with a false value
2. THen it builds a frequency map of the source string counting the number of appearance of each character in the source string
3. then for each char in the target string, it checks if the character has a entry in the frequency map. if not found, then the strings are not anagrams
4. if found, itt decrements the count from the frequency map for that char, and then continues until all the chars are processed
5. finally it checks if all the entries in the frequency map are zero, if any count is non zero, then the strings are not anagrams

## Complexity analysis

The time complexity is explained as below

1. Best Case : O(1), this is when the source and target strings have unequal lengths
2. Worst Case: O(n). this is when both strings are valid anagrams or very similar. The algorithm processes all the characters in both the strings O(n)+O(n) = O(n). The algorithm also validates the frequency count. Let’s assume k entries are made, then O(k)

This means, worst case is O(n)+O(n)+O(k)=O(n)

3. Average Case: O(n). this is because apart from the best case, the algorithm processes each source and target strings similarly to find the results

The space complexity is explained as below

1. Best Case O(1):
   This is when the source and target strings have unequal lengths it returns early without allocating any spaces apart from the input strings

2. Average Case O(k)
   here k is the number of unique chars in the source string. the frequency map stores one entry per unique character

3. Worst case O(n)
   this is when all the chars in the source string are unique, then the frequency map stores n entries

## Output

Here is the output of this task.

![Output](output.png)
