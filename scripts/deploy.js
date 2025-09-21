const hre = require('hardhat');
    
//Get Balance Function 
    async function getBalances(address){
       const balnceBigInt = await hre.ethers.provider.getBalance(address);
       return hre.ethers.formatEther(balnceBigInt);
    }
    // Console Blances Function
    async function consoleBlances(addresses){
        let counter = 0;
        for(const address of addresses){
            console.log(`Address ${counter} balance:`, await getBalances(address));
        }
    }
    // Memos Function
     async function consoleMemos(memos) {
        for(const memo of memos){
            const timestamp = memo.timestamp;
            const name = memo.name;
            const from = memo.from;
            const message = memo.message;
            console.log(`At ${timestamp}, name ${name}, from ${from}, message ${message}`);            
        }
    }    
async function main(){
    const chai = await hre.ethers.getContractFactory("chai");
    const myChaiContract = await chai.deploy();
    await myChaiContract.waitForDeployment();
    console.log('Contract Address', await myChaiContract.getAddress());

    const [owner, from1, from2, from3] = await hre.ethers.getSigners();
    const addresses = [owner.address,from1.address,from2.address,from3.address];
    
        console.log('Before Buying Chai');
    await consoleBlances(addresses);
    const amount = {value:hre.ethers.parseEther('1')};
    await myChaiContract.connect(from1).buyChai('Bilal','Alahamdulillah',amount);
    await myChaiContract.connect(from2).buyChai('Kulsoom','Alahamdulillah',amount);
    await myChaiContract.connect(from3).buyChai('Abdul Kareem','Alahamdulillah',amount);

    console.log('After Buying Chai');
    await consoleBlances(addresses);
    await myChaiContract.connect(from1).buyChai('Bilal','Alahamdulillah',amount)
    await myChaiContract.connect(from1).buyChai('Bilal','Alahamdulillah',amount);
    await myChaiContract.connect(from2).buyChai('Kulsoom','Alahamdulillah',amount);
    await myChaiContract.connect(from3).buyChai('Abdul Kareem','Alahamdulillah',amount);

    const memos = await myChaiContract.getMemos();
    consoleMemos(memos);
}

main().catch((error => {
console.error(error);
process.exitCode = 1;
}
));