const hre = require('hardhat');
async function main(){
    const chai = await hre.ethers.getContractFactory("chai");
    const myChaiContract = await chai.deploy();
    await myChaiContract.waitForDeployment();
    console.log('Contract Address', await myChaiContract.getAddress());
}

main().catch((error => {
    console.error(error);
    process.exitCode = 1;
  }
));