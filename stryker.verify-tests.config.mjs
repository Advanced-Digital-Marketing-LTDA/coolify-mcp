/** The verify-tests CI job. It needs the Vitest runner, because the command runner in stryker.config.mjs cannot tell which test detects a mutant. */
export default {
  testRunner: "vitest",
  coverageAnalysis: "perTest",
  timeoutMS: 10000,
  concurrency: 2,
};
