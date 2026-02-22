import { expect } from "chai";
import { ethers } from "hardhat";

describe("CambriaRealms", () => {
  async function deploy() {
    const [owner, player1, player2] = await ethers.getSigners();
    const factory = await ethers.getContractFactory("CambriaRealms");
    const contract = await factory.deploy(await owner.getAddress());
    await contract.waitForDeployment();
    return { contract, owner, player1, player2 };
  }

  it("registers and assigns castle to first wallet", async () => {
    const { contract, player1 } = await deploy();
    const tx = await contract.connect(player1).register();
    await expect(tx)
      .to.emit(contract, "RealmRegistered")
      .withArgs(await player1.getAddress(), 0, 0);
    const ownerOfCastle = await contract.ownerOf(0n);
    expect(ownerOfCastle).to.equal(await player1.getAddress());
  });

  it("prevents double registration", async () => {
    const { contract, player1 } = await deploy();
    await contract.connect(player1).register();
    await expect(contract.connect(player1).register()).to.be.revertedWithCustomError(
      contract,
      "AlreadyRegistered"
    );
  });

  it("allows specific claim", async () => {
    const { contract, player1, player2 } = await deploy();
    await contract.connect(player1).register();
    await contract.connect(player2).claimSpecific(2n);
    expect(await contract.ownerOf(2n)).to.equal(await player2.getAddress());
  });
});
