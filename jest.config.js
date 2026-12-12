export default {
  testEnvironment: 'jsdom',
  verbose: true,
  transform: {
    '\\.html$': '<rootDir>/jest.html-transform.cjs',
  },
  moduleNameMapper: {
    '^(.+\\.html)\\?raw$': '$1',
  },
};