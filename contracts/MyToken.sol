// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";
import "./BlackList.sol";

contract MyToken is ERC20, Ownable, BlackList {

    uint8 private _decimals = 18;

    constructor(string memory name_, string memory symbol_) ERC20(name_, symbol_) {
    }

    event Logg(string _message);

    modifier log(string memory _message) {
        _;
        emit Logg(_message);
    }

    function decimals() public view override returns (uint8 decs) {
        return _decimals;
    }

    function mint(address _to, uint256 amount) external onlyOwner log("Minted") {
        _mint(_to, amount);
    }

    function burn(uint256 amount) external log("Burnt") {
        _burn(msg.sender, amount);
    }

    function checkBlackList(address address_) public log("BlackList checked") {
        require(!isBlackListed(address_), "Hey! This account is black listed!");
    }

    function _update(address from, address to, uint256 value) internal override {
        _beforeTokenTransfer(from, to);
        emit Logg("My update");
        super._update(from, to, value);
    }

    function _beforeTokenTransfer(address from, address to) internal {
        checkBlackList(from);
        checkBlackList(to);
    }
}