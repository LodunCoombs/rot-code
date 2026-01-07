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
      { input: [[1, 5, 5, 9], 10], output: [0, 3] },
      { input: [[0, 4, 3, 0], 0], output: [0, 3] },
      { input: [[-1, -2, -3, -4, -5], -8], output: [2, 4] },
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
];
