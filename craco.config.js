// craco.config.js — plain build config (Emergent dev tooling removed)
const path = require("path");

module.exports = {
  webpack: {
    alias: {
      '@': path.resolve(__dirname, 'src'),
    },
  },
};
