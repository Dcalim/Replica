module.exports = {
  testEnvironment: "node",
  collectCoverageFrom: ["src/utils/**/*.ts", "src/reducers/ui.ts"],
  coverageThreshold: {
    global: { statements: 80, lines: 80, branches: 70, functions: 80 },
  },
  transform: {
    "^.+\\.tsx?$": [
      "ts-jest",
      {
        tsconfig: {
          module: "commonjs",
          esModuleInterop: true,
          jsx: "react-jsx",
          types: ["jest"],
          isolatedModules: true,
        },
      },
    ],
  },
};
