import { ethers } from "ethers";

const Buy = ({ state }) => {
  const buyChai = async (event) => {
    event.preventDefault();
    const { contract } = state;
    const name = document.querySelector("#name").value;
    const message = document.querySelector("#message").value;
    console.log(name, message, contract);

    const amount = { value: ethers.parseEther("0.001") };
    try {
      const transaction = await contract.buyChai(name, message, amount);
      const finalTransaction = await transaction.wait(); // wait for confirmation

      console.log("Transaction successful ✅");
      console.log("Tx Hash:", finalTransaction.hash);
    } catch (error) {
      // User ne reject kar diya
      if (error.code === 4001) {
        console.log("❌ User rejected the transaction");
      }
      // Gas ya ETH kam hai
      else if (error.code === "INSUFFICIENT_FUNDS") {
        console.log("❌ Insufficient funds for gas or value");
      }
      // Contract error ya revert reason
      else if (error.reason) {
        console.log("❌ Transaction reverted:", error.reason);
      } else {
        console.error("❌ Unexpected error:", error);
      }
    }
  };

  return (
    <div class="container">
      <div class="row">
        <div class="col-12">
      <form onSubmit={buyChai}>
        
      
     <div class="mb-3">
  <label for="name" class="form-label">Enter Your Name</label>
  <input type="email" class="form-control" id="name" placeholder="Enter Your Name" />
</div>
<div class="mb-3">
  <label for="message" class="form-label">Message</label>
  <textarea class="form-control" id="message" rows="3"></textarea>
</div> 
<div class="mb-3">
  <button type="submit" class="btn btn-primary">Pay</button> 
</div> 
     </form>

      </div>
      </div>
    </div>
  );
};
export default Buy;
