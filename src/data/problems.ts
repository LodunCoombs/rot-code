export interface Problem {
  id: string;
  title: string;
  difficulty: "Low Aura" | "Mid Aura" | "High Aura" | "Gigachad Aura";
  description: string;
  defaultCode: string;
  examples: { input: string; output: string }[];
  testCases: { input: unknown[]; output: unknown }[];
}

export const PROBLEMS: Problem[] = [
  {
    id: "tutorial-skibidi",
    title: "Skibidi",
    difficulty: "Low Aura",
    description:
      "Welcome to RotCode. To prove you aren't a total NPC and earn your first Aura, you must complete the most sacred task: return the string 'skibidi'.\n\nLiterally just type: return \"skibidi\";",
    defaultCode: `function getAura() {
  // Type: return "skibidi";
  return "";
}`,
    examples: [{ input: "[]", output: '"skibidi"' }],
    testCases: [{ input: [], output: "skibidi" }],
  },
  {
    id: "longest-substring",
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Mid Aura",
    description:
      "Given a string s, find the length of the longest substring without repeating characters.",
    defaultCode: `function lengthOfLongestSubstring(s) {
  // Write your code here
  return 0;
}`,
    examples: [
      { input: 's = "abcabcbb"', output: "3" },
      { input: 's = "bbbbb"', output: "1" },
    ],
    testCases: [
      { input: ["abcabcbb"], output: 3 },
      { input: ["bbbbb"], output: 1 },
      { input: ["pwwkew"], output: 3 },
      { input: [""], output: 0 },
      { input: [" "], output: 1 },
      { input: ["dvdf"], output: 3 },
      { input: ["au"], output: 2 },
    ],
  },
  {
    id: "palindrome-number",
    title: "Palindrome Number",
    difficulty: "Low Aura",
    description:
      "Given an integer x, return true if x is a palindrome, and false otherwise.",
    defaultCode: `function isPalindrome(x) {
  // Write your code here
  return false;
}`,
    examples: [
      { input: "x = 121", output: "true" },
      { input: "x = -121", output: "false" },
    ],
    testCases: [
      { input: [121], output: true },
      { input: [-121], output: false },
      { input: [10], output: false },
      { input: [12321], output: true },
      { input: [0], output: true },
      { input: [11], output: true },
      { input: [1001], output: true },
      { input: [123456], output: false },
      { input: [123321], output: true },
    ],
  },
  {
    id: "trapping-rain-water",
    title: "Trapping Rain Water",
    difficulty: "High Aura",
    description:
      "Given n non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.",
    defaultCode: `function trap(height) {
  // Write your code here
  return 0;
}`,
    examples: [
      { input: "height = [0,1,0,2,1,0,1,3,2,1,2,1]", output: "6" },
      { input: "height = [4,2,0,3,2,5]", output: "9" },
    ],
    testCases: [
      { input: [[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]], output: 6 },
      { input: [[4, 2, 0, 3, 2, 5]], output: 9 },
      { input: [[1, 1, 1]], output: 0 },
      { input: [[3, 0, 2, 0, 4]], output: 7 },
      { input: [[5, 4, 3, 2, 1]], output: 0 },
      { input: [[1, 2, 3, 4, 5]], output: 0 },
      { input: [[0, 0, 0, 0]], output: 0 },
      { input: [[2, 0, 2]], output: 2 },
    ],
  },
  {
    id: "two-sum-awesome",
    title: "Two Sum",
    difficulty: "Low Aura",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
    defaultCode: `function twoSum(nums, target) {
  // Write your code here
  return [];
}`,
    examples: [
      { input: "nums = [2,7,11,15], target = 9", output: "[0,1]" },
      { input: "nums = [3,2,4], target = 6", output: "[1,2]" },
    ],
    testCases: [
      { input: [[2, 7, 11, 15], 9], output: [0, 1] },
      { input: [[3, 2, 4], 6], output: [1, 2] },
      { input: [[3, 3], 6], output: [0, 1] },
      { input: [[1, 5, 6, 9], 10], output: [0, 3] },
      { input: [[0, 4, 3, 0], 0], output: [0, 3] },
      { input: [[-1, -2, -3, -4, -5], -8], output: [2, 4] },
    ],
  },
  {
    id: "valid-parentheses",
    title: "Valid Parentheses",
    difficulty: "Mid Aura",
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.",
    defaultCode: `function isValid(s) {
  // Write your code here
  return false;
}`,
    examples: [
      { input: 's = "()"', output: "true" },
      { input: 's = "()[]{}"', output: "true" },
      { input: 's = "(]"', output: "false" },
    ],
    testCases: [
      { input: ["()"], output: true },
      { input: ["()[]{}"], output: true },
      { input: ["(]"], output: false },
      { input: ["([)]"], output: false },
      { input: ["{[]}"], output: true },
      { input: ["["], output: false },
      { input: ["]"], output: false },
      { input: ["((()))"], output: true },
      { input: ["()("], output: false },
      { input: ["(("], output: false },
    ],
  },
  {
    id: "median-two-sorted-arrays",
    title: "Median of Two Sorted Arrays",
    difficulty: "Gigachad Aura",
    description:
      "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays.\n\nThe overall run time complexity should be O(log (m+n)).",
    defaultCode: `function findMedianSortedArrays(nums1, nums2) {
  // Write your code here
  return 0.0;
}`,
    examples: [
      { input: "nums1 = [1,3], nums2 = [2]", output: "2.0" },
      { input: "nums1 = [1,2], nums2 = [3,4]", output: "2.5" },
    ],
    testCases: [
      { input: [[1, 3], [2]], output: 2.0 },
      {
        input: [
          [1, 2],
          [3, 4],
        ],
        output: 2.5,
      },
      {
        input: [
          [0, 0],
          [0, 0],
        ],
        output: 0.0,
      },
      { input: [[], [1]], output: 1.0 },
      { input: [[2], []], output: 2.0 },
      {
        input: [
          [1, 2, 3],
          [4, 5, 6],
        ],
        output: 3.5,
      },
      {
        input: [
          [1, 1, 1],
          [1, 1, 1],
        ],
        output: 1.0,
      },
    ],
  },
  {
    id: "fizz-buzz-rot",
    title: "Fizz Buzz",
    difficulty: "Low Aura",
    description:
      "The classic, but we need more dopamine. Given an integer n, return a string array answer (1-indexed) where:\n- answer[i] == 'FizzBuzz' if i is divisible by 3 and 5.\n- answer[i] == 'Fizz' if i is divisible by 3.\n- answer[i] == 'Buzz' if i is divisible by 5.\n- answer[i] == i (as a string) if none of the above are true.",
    defaultCode: `function fizzBuzz(n) {
  // Write your code here
  return [];
}`,
    examples: [
      { input: "n = 3", output: '["1","2","Fizz"]' },
      { input: "n = 5", output: '["1","2","Fizz","4","Buzz"]' },
    ],
    testCases: [
      { input: [1], output: ["1"] },
      { input: [3], output: ["1", "2", "Fizz"] },
      { input: [5], output: ["1", "2", "Fizz", "4", "Buzz"] },
      {
        input: [15],
        output: [
          "1",
          "2",
          "Fizz",
          "4",
          "Buzz",
          "Fizz",
          "7",
          "8",
          "Fizz",
          "Buzz",
          "11",
          "Fizz",
          "13",
          "14",
          "FizzBuzz",
        ],
      },
      { input: [0], output: [] },
      { input: [2], output: ["1", "2"] },
    ],
  },
  {
    id: "roman-to-integer",
    title: "Roman to Integer",
    difficulty: "Low Aura",
    description:
      "Roman numerals are represented by seven different symbols: I, V, X, L, C, D and M. Given a roman numeral, convert it to an integer.",
    defaultCode: `function romanToInt(s) {
  // Write your code here
  return 0;
}`,
    examples: [
      { input: 's = "III"', output: "3" },
      { input: 's = "LVIII"', output: "58" },
      { input: 's = "MCMXCIV"', output: "1994" },
    ],
    testCases: [
      { input: ["III"], output: 3 },
      { input: ["LVIII"], output: 58 },
      { input: ["MCMXCIV"], output: 1994 },
      { input: ["IV"], output: 4 },
      { input: ["IX"], output: 9 },
      { input: ["XL"], output: 40 },
      { input: ["XC"], output: 90 },
      { input: ["CD"], output: 400 },
      { input: ["CM"], output: 900 },
    ],
  },
  {
    id: "reverse-string",
    title: "Reverse String",
    difficulty: "Low Aura",
    description:
      "Write a function that reverses a string. The input string is given as an array of characters s. You must do this by modifying the input array in-place, but for this challenge, return the reversed array.",
    defaultCode: `function reverseString(s) {
  // Write your code here
  return s;
}`,
    examples: [
      { input: 's = ["h","e","l","l","o"]', output: '["o","l","l","e","h"]' },
      {
        input: 's = ["H","a","n","n","a","h"]',
        output: '["h","a","n","n","a","H"]',
      },
    ],
    testCases: [
      { input: [["h", "e", "l", "l", "o"]], output: ["o", "l", "l", "e", "h"] },
      {
        input: [["H", "a", "n", "n", "a", "h"]],
        output: ["h", "a", "n", "n", "a", "H"],
      },
      { input: [["a", "b"]], output: ["b", "a"] },
      { input: [["A", " "]], output: [" ", "A"] },
      { input: [["!"]], output: ["!"] },
    ],
  },
  {
    id: "group-anagrams",
    title: "Group Anagrams",
    difficulty: "Mid Aura",
    description:
      "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
    defaultCode: `function groupAnagrams(strs) {
  // Write your code here
  return [];
}`,
    examples: [
      {
        input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
        output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
      },
    ],
    testCases: [
      {
        input: [["eat", "tea", "tan", "ate", "nat", "bat"]],
        output: [["eat", "tea", "ate"], ["tan", "nat"], ["bat"]],
      },
      { input: [[""]], output: [[""]] },
      { input: [["a"]], output: [["a"]] },
      { input: [["a", "b", "c"]], output: [["a"], ["b"], ["c"]] },
      {
        input: [["abc", "bca", "cab", "xyz"]],
        output: [["abc", "bca", "cab"], ["xyz"]],
      },
    ],
  },
  {
    id: "valid-anagram",
    title: "Valid Anagram",
    difficulty: "Low Aura",
    description:
      "Given two strings s and t, return true if t is an anagram of s, and false otherwise.",
    defaultCode: `function isAnagram(s, t) {
  // Write your code here
  return false;
}`,
    examples: [
      { input: 's = "anagram", t = "nagaram"', output: "true" },
      { input: 's = "rat", t = "car"', output: "false" },
    ],
    testCases: [
      { input: ["anagram", "nagaram"], output: true },
      { input: ["rat", "car"], output: false },
      { input: ["a", "ab"], output: false },
      { input: ["listen", "silent"], output: true },
      { input: ["", ""], output: true },
      { input: ["aacc", "ccac"], output: false },
    ],
  },
  {
    id: "contains-duplicate",
    title: "Contains Duplicate",
    difficulty: "Low Aura",
    description:
      "Given an integer array nums, return true if any value appears at least twice in the array, and return false if every element is distinct.",
    defaultCode: `function containsDuplicate(nums) {
  // Write your code here
  return false;
}`,
    examples: [
      { input: "nums = [1,2,3,1]", output: "true" },
      { input: "nums = [1,2,3,4]", output: "false" },
    ],
    testCases: [
      { input: [[1, 2, 3, 1]], output: true },
      { input: [[1, 2, 3, 4]], output: false },
      { input: [[1, 1, 1, 3, 3, 4, 3, 2, 4, 2]], output: true },
      { input: [[]], output: false },
      { input: [[1]], output: false },
      { input: [[1, 2, 1]], output: true },
    ],
  },
  {
    id: "edit-distance",
    title: "Edit Distance",
    difficulty: "High Aura",
    description:
      "Given two strings word1 and word2, return the minimum number of operations required to convert word1 to word2. You have three operations permitted on a word: Insert a character, Delete a character, Replace a character.",
    defaultCode: `function minDistance(word1, word2) {
  // Write your code here
  return 0;
}`,
    examples: [
      { input: 'word1 = "horse", word2 = "ros"', output: "3" },
      { input: 'word1 = "intention", word2 = "execution"', output: "5" },
    ],
    testCases: [
      { input: ["horse", "ros"], output: 3 },
      { input: ["intention", "execution"], output: 5 },
      { input: ["", "abc"], output: 3 },
      { input: ["abc", ""], output: 3 },
      { input: ["", ""], output: 0 },
      { input: ["a", "b"], output: 1 },
      { input: ["ab", "ac"], output: 1 },
    ],
  },
  {
    id: "best-time-to-buy-stock",
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Low Aura",
    description:
      "You are given an array prices where prices[i] is the price of a given stock on the ith day. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
    defaultCode: `function maxProfit(prices) {
  // Write your code here
  return 0;
}`,
    examples: [
      { input: "prices = [7,1,5,3,6,4]", output: "5" },
      { input: "prices = [7,6,4,3,1]", output: "0" },
    ],
    testCases: [
      { input: [[7, 1, 5, 3, 6, 4]], output: 5 },
      { input: [[7, 6, 4, 3, 1]], output: 0 },
      { input: [[1, 2]], output: 1 },
      { input: [[2, 4, 1]], output: 2 },
      { input: [[1, 2, 3, 4, 5]], output: 4 },
      { input: [[]], output: 0 },
    ],
  },
  {
    id: "top-k-frequent",
    title: "Top K Frequent Elements",
    difficulty: "Mid Aura",
    description:
      "Given an integer array nums and an integer k, return the k most frequent elements. You may return the answer in any order.",
    defaultCode: `function topKFrequent(nums, k) {
  // Write your code here
  return [];
}`,
    examples: [
      { input: "nums = [1,1,1,2,2,3], k = 2", output: "[1,2]" },
      { input: "nums = [1], k = 1", output: "[1]" },
    ],
    testCases: [
      { input: [[1, 1, 1, 2, 2, 3], 2], output: [1, 2] },
      { input: [[1], 1], output: [1] },
      { input: [[1, 2], 2], output: [1, 2] },
      { input: [[4, 1, -1, 2, -1, 2, 3], 2], output: [-1, 2] },
      { input: [[1, 1, 2, 2, 3, 3], 3], output: [1, 2, 3] },
    ],
  },
  {
    id: "maximum-subarray",
    title: "Maximum Subarray",
    difficulty: "Low Aura",
    description:
      "Given an integer array nums, find the contiguous subarray (containing at least one number) which has the largest sum and return its sum.",
    defaultCode: `function maxSubArray(nums) {
  // Write your code here
  return 0;
}`,
    examples: [
      { input: "nums = [-2,1,-3,4,-1,2,1,-5,4]", output: "6" },
      { input: "nums = [1]", output: "1" },
    ],
    testCases: [
      { input: [[-2, 1, -3, 4, -1, 2, 1, -5, 4]], output: 6 },
      { input: [[1]], output: 1 },
      { input: [[5, 4, -1, 7, 8]], output: 23 },
      { input: [[-1]], output: -1 },
      { input: [[-2, -1]], output: -1 },
      { input: [[1, 2, 3]], output: 6 },
    ],
  },
  {
    id: "merge-k-lists",
    title: "Merge k Sorted Lists",
    difficulty: "High Aura",
    description:
      "You are given an array of k linked-lists lists, each linked-list is sorted in ascending order. Merge all the linked-lists into one sorted linked-list and return it. (For this challenge, use arrays instead of linked lists).",
    defaultCode: `function mergeKLists(lists) {
  // Write your code here
  return [];
}`,
    examples: [
      { input: "lists = [[1,4,5],[1,3,4],[2,6]]", output: "[1,1,2,3,4,4,5,6]" },
    ],
    testCases: [
      {
        input: [
          [
            [1, 4, 5],
            [1, 3, 4],
            [2, 6],
          ],
        ],
        output: [1, 1, 2, 3, 4, 4, 5, 6],
      },
      { input: [[]], output: [] },
      { input: [[[]]], output: [] },
      { input: [[[1]]], output: [1] },
      {
        input: [
          [
            [1, 2],
            [1, 2],
          ],
        ],
        output: [1, 1, 2, 2],
      },
      {
        input: [
          [
            [10, 20],
            [5, 15],
            [1, 30],
          ],
        ],
        output: [1, 5, 10, 15, 20, 30],
      },
    ],
  },
  {
    id: "three-sum",
    title: "3Sum",
    difficulty: "Mid Aura",
    description:
      "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0. The solution set must not contain duplicate triplets.",
    defaultCode: `function threeSum(nums) {
  // Write your code here
  return [];
}`,
    examples: [
      { input: "nums = [-1,0,1,2,-1,-4]", output: "[[-1,-1,2],[-1,0,1]]" },
    ],
    testCases: [
      {
        input: [[-1, 0, 1, 2, -1, -4]],
        output: [
          [-1, -1, 2],
          [-1, 0, 1],
        ],
      },
      { input: [[0, 1, 1]], output: [] },
      { input: [[0, 0, 0]], output: [[0, 0, 0]] },
      { input: [[]], output: [] },
      { input: [[0]], output: [] },
      {
        input: [[-2, 0, 1, 1, 2]],
        output: [
          [-2, 0, 2],
          [-2, 1, 1],
        ],
      },
    ],
  },
  {
    id: "regular-expression-matching",
    title: "Regular Expression Matching",
    difficulty: "Gigachad Aura",
    description:
      "Given an input string s and a pattern p, implement regular expression matching with support for '.' and '*' where '.' matches any single character and '*' matches zero or more of the preceding element.",
    defaultCode: `function isMatch(s, p) {
  // Write your code here
  return false;
}`,
    examples: [
      { input: 's = "aa", p = "a"', output: "false" },
      { input: 's = "aa", p = "a*"', output: "true" },
      { input: 's = "ab", p = ".*"', output: "true" },
    ],
    testCases: [
      { input: ["aa", "a"], output: false },
      { input: ["aa", "a*"], output: true },
      { input: ["ab", ".*"], output: true },
      { input: ["aab", "c*a*b"], output: true },
      { input: ["mississippi", "mis*is*p*."], output: false },
      { input: ["a", ".*..a*"], output: false },
      { input: ["", "a*b*c*"], output: true },
    ],
  },
];
