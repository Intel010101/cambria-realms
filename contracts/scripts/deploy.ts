import { ethers } from "hardhat";

async function main() {
  const [deployer] = await ethers.getSigners();
  console.log("Deploying with", deployer.address);

  const factory = await ethers.getContractFactory("CambriaRealms");
  const contract = await factory.deploy(deployer.address);
  await contract.deployed();

  console.log("CambriaRealms deployed to:", contract.address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
