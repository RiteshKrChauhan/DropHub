import React from "react";
import { canisterId, createActor } from "../../../declarations/token_backend";
import { Principal } from "@dfinity/principal";
import { AuthClient } from '@dfinity/auth-client';
import { HttpAgent } from "@dfinity/agent";

function Transfer() {
  const [recipientID, setID] = React.useState("");
  const [amount, setAmount] = React.useState("");
  const [isDisabled, setDisable] = React.useState(false);
  const [feedback, setFeedback] = React.useState("");
  const [isHidden, setHidden] = React.useState(true);

  async function handleClick() {
    setDisable(true);
    setHidden(true);

    const authClient = await AuthClient.create();
    const identity = await authClient.getIdentity();

    const agent = new HttpAgent({ identity });
    
    // Fetch root key for certificate validation during development
    if (process.env.DFX_NETWORK !== "ic") {
      await agent.fetchRootKey();
    }

    const authenticatedCanister = createActor(canisterId, {
      agent,
    });
    
    const recipient = Principal.fromText(recipientID);
    const result = await authenticatedCanister.transfer(recipient, Number(amount));
    
    setFeedback(result);
    setHidden(false);
    setDisable(false);
  }

  return (
    <div className="window white">
      <div className="transfer">
        <fieldset>
          <legend>To Account:</legend>
          <ul>
            <li>
              <input
                type="text"
                id="transfer-to-id"
                value={recipientID}
                onChange={(e) => setID(e.target.value)}
              />
            </li>
          </ul>
        </fieldset>
        <fieldset>
          <legend>Amount:</legend>
          <ul>
            <li>
              <input
                type="number"
                id="amount"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
              />
            </li>
          </ul>
        </fieldset>
        <p className="trade-buttons">
          <button id="btn-transfer" onClick={handleClick} disabled={isDisabled}>
            Transfer
          </button>
        </p>
        <p hidden={isHidden}>{feedback}</p>
      </div>
    </div>
  );
}

export default Transfer;
