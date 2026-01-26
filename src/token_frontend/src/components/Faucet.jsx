import React from "react";
import { canisterId, createActor } from "../../../declarations/token_backend";
import { AuthClient } from '@dfinity/auth-client';
import { HttpAgent } from "@dfinity/agent";

function Faucet() {

  const [isDisabled, setDisable]= React.useState(false);
  const [buttonText, setText]= React.useState("Gimme gimme");

  async function handleClick(event) {
    setDisable(true);

    const authClient = await AuthClient.create();
    const identity = await authClient.getIdentity();

    const agent = new HttpAgent({ identity });
    
    // Fetch root key for certificate validation during development
    if (process.env.DFX_NETWORK !== "ic") {
      await agent.fetchRootKey();
    }

    const authenticatedCanister= createActor(canisterId, {
      agent,
    });

    const result= await authenticatedCanister.payOut();
    setText(result);
  }

  return (
    <div className="blue window">
      <h2>
        <span role="img" aria-label="tap emoji">
          🚰
        </span>
        Faucet
      </h2>
      <label>Get your free DropCoin tokens here! Claim 10,000 DRP tokens to your account.</label>
      <p className="trade-buttons">
        <button id="btn-payout" onClick={handleClick} disabled={isDisabled}>
          {buttonText}
        </button>
      </p>
    </div>
  );
}

export default Faucet;
