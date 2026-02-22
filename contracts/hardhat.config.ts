import { config as dotenvConfig } from "dotenv";
import { HardhatUserConfig } from "hardhat/config";
import "@nomicfoundation/hardhat-toolbox";

dotenvConfig({ path: "./.env" });

const deployerKey = process.env.DEPLOYER_PRIVATE_KEY ?? "";
const accounts = deployerKey ? [deployerKey] : [];
const abstractChainId = process.env.ABSTRACT_CHAIN_ID
  ? parseInt(process.env.ABSTRACT_CHAIN_ID, 10)
  : 11124; // fallback for Abstract testnet

const config: HardhatUserConfig = {
  solidity: {
    version: "0.8.25",
    settings: {
      optimizer: {
        enabled: true,
        runs: 200,
      },
    },
  },
  networks: {
    sepolia: {
      url: process.env.SEPOLIA_RPC_URL || "",
      accounts,
    },
    abstractTestnet: {
      url: process.env.ABSTRACT_RPC_URL || "",
      chainId: abstractChainId,
      accounts,
    },
  },
};

export default config;
