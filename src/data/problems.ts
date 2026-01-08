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
  {
    id: "fibonacci-number",
    title: "Fibonacci Number",
    difficulty: "Low Aura",
    description:
      "The Fibonacci numbers, commonly denoted F(n) form a sequence, called the Fibonacci sequence, such that each number is the sum of the two preceding ones, starting from 0 and 1. Given n, calculate F(n).",
    defaultCode: `function fib(n) {
  // Write your code here
  return 0;
}`,
    examples: [
      { input: "n = 2", output: "1" },
      { input: "n = 3", output: "2" },
      { input: "n = 4", output: "3" },
    ],
    testCases: [
      { input: [2], output: 1 },
      { input: [3], output: 2 },
      { input: [4], output: 3 },
      { input: [0], output: 0 },
      { input: [1], output: 1 },
      { input: [10], output: 55 },
      { input: [20], output: 6765 },
    ],
  },
  {
    id: "container-with-most-water",
    title: "Container With Most Water",
    difficulty: "Mid Aura",
    description:
      "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container, such that the container contains the most water.",
    defaultCode: `function maxArea(height) {
  // Write your code here
  return 0;
}`,
    examples: [{ input: "height = [1,8,6,2,5,4,8,3,7]", output: "49" }],
    testCases: [
      { input: [[1, 8, 6, 2, 5, 4, 8, 3, 7]], output: 49 },
      { input: [[1, 1]], output: 1 },
      { input: [[4, 3, 2, 1, 4]], output: 16 },
      { input: [[1, 2, 1]], output: 2 },
      { input: [[2, 3, 4, 5, 18, 17, 6]], output: 17 },
    ],
  },
  {
    id: "climbing-stairs",
    title: "Climbing Stairs",
    difficulty: "Low Aura",
    description:
      "You are climbing a staircase. It takes n steps to reach the top. Each time you can either climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    defaultCode: `function climbStairs(n) {
  // Write your code here
  return 0;
}`,
    examples: [
      { input: "n = 2", output: "2" },
      { input: "n = 3", output: "3" },
    ],
    testCases: [
      { input: [2], output: 2 },
      { input: [3], output: 3 },
      { input: [1], output: 1 },
      { input: [4], output: 5 },
      { input: [5], output: 8 },
      { input: [10], output: 89 },
      { input: [45], output: 1836311903 },
    ],
  },
  {
    id: "longest-palindromic-substring",
    title: "Longest Palindromic Substring",
    difficulty: "Mid Aura",
    description:
      "Given a string s, return the longest palindromic substring in s.",
    defaultCode: `function longestPalindrome(s) {
  // Write your code here
  return "";
}`,
    examples: [
      { input: 's = "babad"', output: '"bab"' },
      { input: 's = "cbbd"', output: '"bb"' },
    ],
    testCases: [
      { input: ["babad"], output: "bab" },
      { input: ["cbbd"], output: "bb" },
      { input: ["a"], output: "a" },
      { input: ["ac"], output: "a" },
      { input: ["racecar"], output: "racecar" },
      { input: ["abbcccbbbcaaccbababcbcabca"], output: "bbcccbb" },
    ],
  },
  {
    id: "valid-palindrome-ii",
    title: "Valid Palindrome",
    difficulty: "Low Aura",
    description:
      "A phrase is a palindrome if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.",
    defaultCode: `function isPalindrome(s) {
  // Write your code here
  return false;
}`,
    examples: [
      {
        input: 's = "A man, a plan, a canal: Panama"',
        output: "true",
      },
      { input: 's = "race a car"', output: "false" },
    ],
    testCases: [
      { input: ["A man, a plan, a canal: Panama"], output: true },
      { input: ["race a car"], output: false },
      { input: [" "], output: true },
      { input: ["ab_a"], output: true },
      { input: ["0P"], output: false },
      { input: ["a."], output: true },
    ],
  },
  {
    id: "rotate-image",
    title: "Rotate Image",
    difficulty: "Mid Aura",
    description:
      "You are given an n x n 2D matrix representing an image, rotate the image by 90 degrees (clockwise). You have to rotate the image in-place, but return the modified matrix for this challenge.",
    defaultCode: `function rotate(matrix) {
  // Write your code here
  return matrix;
}`,
    examples: [
      {
        input: "matrix = [[1,2,3],[4,5,6],[7,8,9]]",
        output: "[[7,4,1],[8,5,2],[9,6,3]]",
      },
    ],
    testCases: [
      {
        input: [
          [
            [1, 2, 3],
            [4, 5, 6],
            [7, 8, 9],
          ],
        ],
        output: [
          [7, 4, 1],
          [8, 5, 2],
          [9, 6, 3],
        ],
      },
      {
        input: [
          [
            [5, 1, 9, 11],
            [2, 4, 8, 10],
            [13, 3, 6, 7],
            [15, 14, 12, 16],
          ],
        ],
        output: [
          [15, 13, 2, 5],
          [14, 3, 4, 1],
          [12, 6, 8, 9],
          [16, 7, 10, 11],
        ],
      },
      { input: [[[1]]], output: [[1]] },
      {
        input: [
          [
            [1, 2],
            [3, 4],
          ],
        ],
        output: [
          [3, 1],
          [4, 2],
        ],
      },
    ],
  },
  {
    id: "sudoku-solver-evil",
    title: "Sudoku Solver",
    difficulty: "Gigachad Aura",
    description:
      "Write a program to solve a Sudoku puzzle by filling the empty cells. A sudoku solution must satisfy all of the following rules: 1. Each of the digits 1-9 must occur exactly once in each row. 2. Each of the digits 1-9 must occur exactly once in each column. 3. Each of the digits 1-9 must occur exactly once in each of the 9 3x3 sub-boxes of the grid. Empty cells are filled with '.'. Return the solved board.",
    defaultCode: `function solveSudoku(board) {
  // Write your code here
  return board;
}`,
    examples: [
      {
        input:
          'board = [["5","3",".",".","7",".",".",".","."],["6",".",".","1","9","5",".",".","."],[".","9","8",".",".",".",".","6","."],["8",".",".",".","6",".",".",".","3"],["4",".",".","8",".","3",".",".","1"],["7",".",".",".","2",".",".",".","6"],[".","6",".",".",".",".","2","8","."],[".",".",".","4","1","9",".",".","5"],[".",".",".",".","8",".",".","7","9"]]',
        output:
          '[["5","3","4","6","7","8","9","1","2"],["6","7","2","1","9","5","3","4","8"],["1","9","8","3","4","2","5","6","7"],["8","5","9","7","6","1","4","2","3"],["4","2","6","8","5","3","7","9","1"],["7","1","3","9","2","4","8","5","6"],["9","6","1","5","3","7","2","8","4"],["2","8","7","4","1","9","6","3","5"],["3","4","5","2","8","6","1","7","9"]]',
      },
    ],
    testCases: [
      {
        input: [
          [
            ["5", "3", ".", ".", "7", ".", ".", ".", "."],
            ["6", ".", ".", "1", "9", "5", ".", ".", "."],
            [".", "9", "8", ".", ".", ".", ".", "6", "."],
            ["8", ".", ".", ".", "6", ".", ".", ".", "3"],
            ["4", ".", ".", "8", ".", "3", ".", ".", "1"],
            ["7", ".", ".", ".", "2", ".", ".", ".", "6"],
            [".", "6", ".", ".", ".", ".", "2", "8", "."],
            [".", ".", ".", "4", "1", "9", ".", ".", "5"],
            [".", ".", ".", ".", "8", ".", ".", "7", "9"],
          ],
        ],
        output: [
          ["5", "3", "4", "6", "7", "8", "9", "1", "2"],
          ["6", "7", "2", "1", "9", "5", "3", "4", "8"],
          ["1", "9", "8", "3", "4", "2", "5", "6", "7"],
          ["8", "5", "9", "7", "6", "1", "4", "2", "3"],
          ["4", "2", "6", "8", "5", "3", "7", "9", "1"],
          ["7", "1", "3", "9", "2", "4", "8", "5", "6"],
          ["9", "6", "1", "5", "3", "7", "2", "8", "4"],
          ["2", "8", "7", "4", "1", "9", "6", "3", "5"],
          ["3", "4", "5", "2", "8", "6", "1", "7", "9"],
        ],
      },
      {
        input: [
          [
            [".", ".", "9", "7", "4", "8", ".", ".", "."],
            ["7", ".", ".", ".", ".", ".", ".", ".", "."],
            [".", "2", ".", "1", ".", "9", ".", ".", "."],
            [".", ".", "7", ".", ".", ".", "2", "4", "."],
            [".", "6", "4", ".", "1", ".", "5", "9", "."],
            [".", "9", "8", ".", ".", ".", "3", ".", "."],
            [".", ".", ".", "8", ".", "3", ".", "2", "."],
            [".", ".", ".", ".", ".", ".", ".", ".", "6"],
            [".", ".", ".", "2", "7", "5", "9", ".", "."],
          ],
        ],
        output: [
          ["5", "1", "9", "7", "4", "8", "6", "3", "2"],
          ["7", "8", "3", "6", "5", "2", "4", "1", "9"],
          ["4", "2", "6", "1", "3", "9", "8", "7", "5"],
          ["3", "5", "7", "9", "8", "6", "2", "4", "1"],
          ["2", "6", "4", "3", "1", "7", "5", "9", "8"],
          ["1", "9", "8", "5", "2", "4", "3", "6", "7"],
          ["9", "7", "5", "8", "6", "3", "1", "2", "4"],
          ["8", "3", "2", "4", "9", "1", "7", "5", "6"],
          ["6", "4", "1", "2", "7", "5", "9", "8", "3"],
        ],
      },
      {
        input: [
          [
            ["8", ".", ".", ".", ".", ".", ".", ".", "."],
            [".", ".", "3", "6", ".", ".", ".", ".", "."],
            [".", "7", ".", ".", "9", ".", "2", ".", "."],
            [".", "5", ".", ".", ".", "7", ".", ".", "."],
            [".", ".", ".", ".", "4", "5", "7", ".", "."],
            [".", ".", ".", "1", ".", ".", ".", "3", "."],
            [".", ".", "1", ".", ".", ".", ".", "6", "8"],
            [".", ".", "8", "5", ".", ".", ".", "1", "."],
            [".", "9", ".", ".", ".", ".", "4", ".", "."],
          ],
        ],
        output: [
          ["8", "1", "2", "7", "5", "3", "6", "4", "9"],
          ["9", "4", "3", "6", "8", "2", "1", "7", "5"],
          ["6", "7", "5", "4", "9", "1", "2", "8", "3"],
          ["1", "5", "4", "2", "3", "7", "8", "9", "6"],
          ["3", "6", "9", "8", "4", "5", "7", "2", "1"],
          ["2", "8", "7", "1", "6", "9", "5", "3", "4"],
          ["5", "2", "1", "9", "7", "4", "3", "6", "8"],
          ["4", "3", "8", "5", "2", "6", "9", "1", "7"],
          ["7", "9", "6", "3", "1", "8", "4", "5", "2"],
        ],
      },
      {
        input: [
          [
            [".", ".", ".", ".", ".", ".", ".", ".", "."],
            [".", ".", ".", ".", ".", ".", ".", ".", "."],
            [".", ".", ".", ".", ".", ".", ".", ".", "."],
            [".", ".", ".", ".", ".", ".", ".", ".", "."],
            [".", ".", ".", ".", ".", ".", ".", ".", "."],
            [".", ".", ".", ".", ".", ".", ".", ".", "."],
            [".", ".", ".", ".", ".", ".", ".", ".", "."],
            [".", ".", ".", ".", ".", ".", ".", ".", "."],
            [".", ".", ".", ".", ".", ".", ".", ".", "."],
          ],
        ],
        output: [
          ["1", "2", "3", "4", "5", "6", "7", "8", "9"],
          ["4", "5", "6", "7", "8", "9", "1", "2", "3"],
          ["7", "8", "9", "1", "2", "3", "4", "5", "6"],
          ["2", "1", "4", "3", "6", "5", "8", "9", "7"],
          ["3", "6", "5", "8", "9", "7", "2", "1", "4"],
          ["8", "9", "7", "2", "1", "4", "3", "6", "5"],
          ["5", "3", "1", "6", "4", "2", "9", "7", "8"],
          ["6", "4", "2", "9", "7", "8", "5", "3", "1"],
          ["9", "7", "8", "5", "3", "1", "6", "4", "2"],
        ],
      },
      {
        input: [
          [
            [".", ".", "5", "3", ".", ".", ".", ".", "."],
            ["8", ".", ".", ".", ".", ".", ".", "2", "."],
            [".", "7", ".", ".", "1", ".", "5", ".", "."],
            ["4", ".", ".", ".", ".", "5", "3", ".", "."],
            [".", "1", ".", ".", "7", ".", ".", ".", "6"],
            [".", ".", "3", "2", ".", ".", ".", "8", "."],
            [".", "6", ".", "5", ".", ".", ".", ".", "9"],
            [".", ".", "4", ".", ".", ".", ".", "3", "."],
            [".", ".", ".", ".", ".", "9", "7", ".", "."],
          ],
        ],
        output: [
          ["1", "4", "5", "3", "2", "7", "6", "9", "8"],
          ["8", "3", "9", "6", "5", "4", "1", "2", "7"],
          ["6", "7", "2", "9", "1", "8", "5", "4", "3"],
          ["4", "9", "6", "1", "8", "5", "3", "7", "2"],
          ["2", "1", "8", "4", "7", "3", "9", "5", "6"],
          ["7", "5", "3", "2", "9", "6", "4", "8", "1"],
          ["3", "6", "7", "5", "4", "2", "8", "1", "9"],
          ["9", "8", "4", "7", "6", "1", "2", "3", "5"],
          ["5", "2", "1", "8", "3", "9", "7", "6", "4"],
        ],
      },
    ],
  },
  {
    id: "move-zeroes",
    title: "Move Zeroes",
    difficulty: "Low Aura",
    description:
      "Given an integer array nums, move all 0's to the end of it while maintaining the relative order of the non-zero elements. Note that you must do this in-place without making a copy of the array, but return the modified array for this challenge.",
    defaultCode: `function moveZeroes(nums) {
  // Write your code here
  return nums;
}`,
    examples: [{ input: "nums = [0,1,0,3,12]", output: "[1,3,12,0,0]" }],
    testCases: [
      {
        input: [[0, 1, 0, 3, 12]],
        output: [1, 3, 12, 0, 0],
      },
      { input: [[0]], output: [0] },
      { input: [[1, 0]], output: [1, 0] },
      { input: [[0, 0, 1]], output: [1, 0, 0] },
      {
        input: [[4, 2, 4, 0, 0, 3, 0, 5, 1, 0]],
        output: [4, 2, 4, 3, 5, 1, 0, 0, 0, 0],
      },
    ],
  },
  {
    id: "subsets",
    title: "Subsets",
    difficulty: "Mid Aura",
    description:
      "Given an integer array nums of unique elements, return all possible subsets (the power set). The solution set must not contain duplicate subsets. Return the solution in any order.",
    defaultCode: `function subsets(nums) {
  // Write your code here
  return [];
}`,
    examples: [
      {
        input: "nums = [1,2,3]",
        output: "[[],[1],[2],[1,2],[3],[1,3],[2,3],[1,2,3]]",
      },
    ],
    testCases: [
      {
        input: [[1, 2, 3]],
        output: [[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]],
      },
      { input: [[0]], output: [[], [0]] },
      { input: [[]], output: [[]] },
      { input: [[1, 2]], output: [[], [1], [2], [1, 2]] },
    ],
  },
  {
    id: "first-missing-positive",
    title: "First Missing Positive",
    difficulty: "High Aura",
    description:
      "Given an unsorted integer array nums, return the smallest missing positive integer. You must implement an algorithm that runs in O(n) time and uses O(1) auxiliary space.",
    defaultCode: `function firstMissingPositive(nums) {
  // Write your code here
  return 1;
}`,
    examples: [
      { input: "nums = [1,2,0]", output: "3" },
      { input: "nums = [3,4,-1,1]", output: "2" },
      { input: "nums = [7,8,9,11,12]", output: "1" },
    ],
    testCases: [
      { input: [[1, 2, 0]], output: 3 },
      { input: [[3, 4, -1, 1]], output: 2 },
      { input: [[7, 8, 9, 11, 12]], output: 1 },
      { input: [[1]], output: 2 },
      { input: [[2]], output: 1 },
      { input: [[-1, -2]], output: 1 },
      { input: [[1, 1000]], output: 2 },
      {
        input: [
          [
            1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19,
            20,
          ],
        ],
        output: 21,
      },
    ],
  },
  {
    id: "jump-game",
    title: "Jump Game",
    difficulty: "Mid Aura",
    description:
      "You are given an integer array nums. You are initially positioned at the array's first index, and each element in the array represents your maximum jump length at that position. Return true if you can reach the last index, or false otherwise.",
    defaultCode: `function canJump(nums) {
  // Write your code here
  return false;
}`,
    examples: [
      { input: "nums = [2,3,1,1,4]", output: "true" },
      { input: "nums = [3,2,1,0,4]", output: "false" },
    ],
    testCases: [
      { input: [[2, 3, 1, 1, 4]], output: true },
      { input: [[3, 2, 1, 0, 4]], output: false },
      { input: [[0]], output: true },
      { input: [[2, 0, 0]], output: true },
      { input: [[2, 5, 0, 0]], output: true },
      { input: [[1, 2, 3]], output: true },
      { input: [[1, 0, 1, 0]], output: false },
    ],
  },
];
