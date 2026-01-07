export interface Problem {
  id: string;
  title: string;
  description: string;
  defaultCode: string;
  examples: { input: string; output: string }[];
  testCases: { input: [number[], number]; output: number[] }[];
}

export const PROBLEMS: Problem[] = [
  {
    id: "two-sum-awesome",
    title: "Two Sum (But Awesome)",
    description:
      "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.",
    defaultCode: `function twoSum(nums, target) {
  // Write your code here
  // Return the indices, e.g., [0, 1]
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
];
