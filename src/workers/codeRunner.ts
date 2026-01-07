self.onmessage = (e: MessageEvent) => {
  const { code, funcName, testCases } = e.data;
  const logs: string[] = [];

  // Override console.log within the worker
  const originalLog = console.log;
  console.log = (...args) => {
    logs.push(
      args
        .map((a) => {
          if (typeof a === "object") {
            try {
              return JSON.stringify(a);
            } catch {
              return "[Circular]";
            }
          }
          return String(a);
        })
        .join(" ")
    );
  };

  try {
    const userFunc = new Function(`
      ${code}
      return ${funcName};
    `)();

    if (typeof userFunc !== "function") {
      throw new Error(`${funcName} is not defined or is not a function`);
    }

    let passedCount = 0;
    let firstFailure = null;

    for (let i = 0; i < testCases.length; i++) {
      const testCase = testCases[i];
      const input = testCase.input;
      const expected = testCase.output;
      const result = userFunc(...input);

      // Deep equality check using JSON stringify for simplicity in this context
      const isCorrect = JSON.stringify(result) === JSON.stringify(expected);

      if (isCorrect) {
        passedCount++;
      } else if (!firstFailure) {
        firstFailure = {
          input: JSON.stringify(input),
          expected: JSON.stringify(expected),
          actual: JSON.stringify(result),
        };
      }
    }

    if (passedCount === testCases.length) {
      self.postMessage({
        success: true,
        passedCount,
        totalCount: testCases.length,
        logs,
      });
    } else {
      self.postMessage({
        success: false,
        passedCount,
        totalCount: testCases.length,
        firstFailure,
        logs,
      });
    }
  } catch (err) {
    self.postMessage({
      success: false,
      error: err instanceof Error ? err.message : "Unknown error",
      logs,
    });
  } finally {
    console.log = originalLog;
  }
};
