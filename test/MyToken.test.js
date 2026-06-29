const { constants, expectRevert } = require("@openzeppelin/test-helpers");
const { web3 } = require("@openzeppelin/test-helpers/src/setup");
const { expect } = require("chai");
const { ZERO_ADDRESS } = constants;

const MyToken = artifacts.require("MyToken");

let token;

contract("MyToken", async(accounts) => {
    const [owner, user1, user2] = accounts;

    it("Check if deployed", async() => {
        console.log("Owner address: ", owner);
        token = await MyToken.deployed();

        console.log("MyToken deployed to: ", token.address);
        
        expect(await token.name()).to.equal("MyToken");
        expect(await token.symbol()).to.equal("MTK");
        expect(token.address).to.not.equal(ZERO_ADDRESS);
        expect(await token.owner()).to.equal(owner);
    })

    it("Set blacklist", async() => {
        await token.addToBlackList(user2);
        expect(await token.isBlackListed(user2)).to.be.true;
    })

    it("Mint tokens", async () => {
        console.log("Balance of owner: ", web3.utils.fromWei(await token.balanceOf(owner)));
        
        await token.mint(owner, web3.utils.toWei("100"), { from: owner });
        console.log("Balance of owner after mint: ", web3.utils.fromWei(await token.balanceOf(owner)));

        expect(web3.utils.fromWei(await token.balanceOf(owner))).to.equal("100");
        expect(web3.utils.fromWei(await token.balanceOf(user1))).to.equal("0");
    })

    it("Transfer tokens ok", async() => {
        await token.transfer(user1, web3.utils.toWei("50"), { from: owner });
        expect(web3.utils.fromWei(await token.balanceOf(owner))).to.equal("50");
        expect(web3.utils.fromWei(await token.balanceOf(user1))).to.equal("50");
    })

    it("Transfer tokens fail", async() => {
        await expectRevert(token.transfer(user2, web3.utils.toWei("51"), { from: user1 }), "Hey! This account is black listed!");
    })

    it("transferFrom", async () => {
        await token.approve(user2, web3.utils.toWei("30"), { from: user1 }); // user1 autorizza user2 a spendere 30 tokens
        await expectRevert(token.transferFrom(user1, user2, web3.utils.toWei("30"), { from: user2 }), "Hey! This account is black listed!");

        await token.removeFromBlackList(user2, { from: owner });

        await token.transferFrom(user1, user2, web3.utils.toWei("30"), { from: user2 });
        expect(web3.utils.fromWei(await token.balanceOf(user2))).to.equal("30");
        expect(web3.utils.fromWei(await token.balanceOf(user1))).to.equal("20");
    })
})
