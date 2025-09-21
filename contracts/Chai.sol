// SPDX-License-Identifier: MIT
pragma solidity ^0.8.13;

contract chai{
    struct Memo{
        string name;
        string message;
        uint timestamp;
        address from;
    }

    Memo[] memos;

    address payable owner;
    constructor(){
        owner = payable(msg.sender);
    }
    
    function buyChai(string memory _name, string memory _message) public payable{
        require(msg.value > 0 ether, "You need to pay 0.001 ether to buy a chai");
        owner.transfer(msg.value);
        Memo memory newMemo = Memo({
            name: _name,
            message: _message,
            timestamp: block.timestamp,
            from: msg.sender
        });
        memos.push(newMemo);
    }
    
    function getMemos() public view returns(Memo[] memory){
        return memos;
    }

}