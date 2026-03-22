require('dotenv').config();
const HDWalletProvider = require('@truffle/hdwallet-provider');

module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 7545,        // Ganache GUI default
      network_id: "*",
    },
    amoy: {
      provider: () => new HDWalletProvider(
        process.env.MNEMONIC,
        'https://rpc-amoy.polygon.technology'
      ),
      network_id: 80002,
      confirmations: 1,
      timeoutBlocks: 500,
      skipDryRun: true,
      networkCheckTimeout: 120000,
      gas: 5000000,
      gasPrice: 35000000000,
    },
  },
  compilers: {
    solc: {
      version: "0.8.20",
      settings: {
        optimizer: { enabled: true, runs: 200 }
      }
    }
  },
  plugins: ['truffle-plugin-verify'],
  api_keys: {
    polygonscan: process.env.POLYGONSCAN_API_KEY
  }
};
