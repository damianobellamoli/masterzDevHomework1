// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/access/Ownable.sol";

contract BlackList is Ownable {
    mapping(address => bool) public blackListed;

    constructor() Ownable(_msgSender()) {}

    function isBlackListed(address _address) public view returns (bool) {
        return blackListed[_address];
    }

    function addToBlackList(address _address) public onlyOwner {
        blackListed[_address] = true;
    }

    function removeFromBlackList(address _address) public onlyOwner {
        blackListed[_address] = false;
    }
}
