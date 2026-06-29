const MyToken = artifacts.require("MyToken");

module.exports = async(deployer) => {
    await deployer.deploy(MyToken, "MyToken", "MTK");
    const token = await MyToken.deployed();
    console.log("Token deployed to: ", token.address);
}