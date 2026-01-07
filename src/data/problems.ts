export interface Problem {
  id: string;
  title: string;
  difficulty: "Low Aura" | "Mid Aura" | "High Aura";
  description: string;
  defaultCode: string;
  examples: { input: string; output: string }[];
  testCases: { input: unknown[]; output: unknown }[];
}

export const PROBLEMS: Problem[] = [
  {
    id: "two-sum-awesome",
    title: "Two Sum (But Awesome)",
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
    ],
  },
  {
    id: "palindrome-number",
    title: "Palindrome Number Check",
    difficulty: "Low Aura",
    description:
      "Is your code a mirror? Given an integer x, return true if x is a palindrome, and false otherwise.",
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
    ],
  },
  {
    id: "valid-parentheses",
    title: "Valid Vibes Only",
    difficulty: "Mid Aura",
    description:
      "Matching vibes: Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.\n\nAn input string is valid if:\n1. Open brackets must be closed by the same type of brackets.\n2. Open brackets must be closed in the correct order.",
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
    ],
  },
  {
    id: "fizz-buzz-rot",
    title: "FizzBuzz Hyper-Rot",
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
    ],
  },
];
