# Cambria Realms

Pixel-art multiplayer mini-world deployed on Abstract + Sepolia. Players connect with wallets, "login" via smart contract, and first arrivals claim limited assets (castle, farms, houses). Frontend runs in the browser with arrow-key movement and renders a Cambria-style overworld map.

## Stack (initial)
- **Contracts:** Hardhat + TypeScript, Solidity 0.8.25, OpenZeppelin utils
- **Frontend:** Vite + React + Phaser (for tilemap + movement)
- **Wallet integration:** wagmi/viem for Abstract + Sepolia
- **Deployment:** Hardhat scripts + GitHub Actions (to be added)

## Workboard
- [ ] Scaffold contracts package with Hardhat + sample ownership contract
- [ ] Stub frontend app with Phaser tilemap + placeholder sprites
- [ ] Wire wallet login + contract read/write
- [ ] Deployment scripts + env handling for Abstract/Sepolia
