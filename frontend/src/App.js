import abi from "./contract/chai.json";
import { useState, useEffect } from "react";
import { ethers } from "ethers";
import Buy from "./components/Buy";
import Memos from "./components/Memos.jsx";
import "./App.css";

function App() {
  const [state, setState] = useState({
    provider: null,
    signer: null,
    contract: null,
  });

  useEffect(() => {
    const connectWallet = async () => {
      try {
        const { ethereum } = window;
        if (!ethereum) {
          console.log("MetaMask not installed!");
          return;
        }

        // Request accounts (avoid multiple pending requests)
        await ethereum.request({ method: "eth_requestAccounts" });

        const contractAddress = "0x5A03b5016b3434508D76d44dA04194da48d09f43";
        const contractAbi = abi.abi;
        
        const provider = new ethers.BrowserProvider(ethereum);
        const signer = await provider.getSigner();
        const contract = new ethers.Contract(
          contractAddress,
          contractAbi,
          signer
        );

        setState({ provider, signer, contract });
      } catch (error) {
        console.error("Error connecting to wallet:", error);
      }
    };

    connectWallet();
  }, []); // run only once

  //console.log("App state:", state);

  return (
    <div className="App">
      <h2>Wallet Dapp</h2>
      {state.signer ? <p>Wallet connected ✅</p> : <p>Please connect wallet</p>}
      <Buy state={state} />
      <Memos state={state} />
    </div>
  );
}

export default App;
