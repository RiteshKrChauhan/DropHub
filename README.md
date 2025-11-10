# 💎 DropHub

A decentralized token platform built on the Internet Computer Protocol (ICP) that allows users to claim, transfer, and manage DRP (DropCoin) tokens with Internet Identity authentication.

## 🌟 Features

- **Token Faucet**: Claim free 10,000 DRP tokens (one-time per user)
- **Balance Checker**: Check the token balance of any Principal ID
- **Token Transfer**: Send DRP tokens to other users on the network
- **Internet Identity Authentication**: Secure authentication using ICP's Internet Identity
- **Persistent Storage**: Token balances are preserved across canister upgrades

## 🏗️ Project Structure

```
DropHub/
├── src/
│   ├── token_backend/          # Motoko smart contract
│   │   └── main.mo             # Token logic (balances, transfers, faucet)
│   └── token_frontend/         # React frontend application
│       ├── src/
│       │   ├── components/
│       │   │   ├── App.jsx     # Main application component
│       │   │   ├── Header.jsx  # App header with branding
│       │   │   ├── Faucet.jsx  # Token claiming interface
│       │   │   ├── Balance.jsx # Balance checking interface
│       │   │   └── Transfer.jsx # Token transfer interface
│       │   ├── main.jsx        # Entry point with auth logic
│       │   └── index.scss      # Global styles
│       ├── index.html          # HTML template
|       ├── package.json        # Frontend depenedencies
│       └── vite.config.js      # Vite configuration
├── dfx.json                    # DFX canister configuration
└── package.json                # Root configuration
```

## 🛠️ Technology Stack

### Backend
- **Motoko**: Internet Computer's native smart contract language
- **DFX SDK**: Development framework for ICP

### Frontend
- **React 18**: UI library
- **Vite**: Build tool and dev server
- **@dfinity/agent**: ICP agent for canister communication
- **@dfinity/auth-client**: Internet Identity authentication
- **@dfinity/principal**: Principal ID handling
- **Sass**: CSS preprocessing

## 📋 Prerequisites

- Node.js >= 16.0.0
- npm >= 7.0.0
- DFX SDK (Internet Computer SDK)

Install DFX:
```bash
sh -ci "$(curl -fsSL https://internetcomputer.org/install.sh)"
```

## 🚀 Installation & Setup

1. **Clone the repository**
   ```bash
   cd DropHub
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the root directory (already gitignored):
   ```bash
   # Add your Principal ID
   OWNER_PRINCIPAL_ID=your-principal-id-here
   ```

4. **Update the backend configuration**
   
   In `src/token_backend/main.mo`, replace the placeholder Principal ID with your own:
   ```motoko
   let owner: Principal = Principal.fromText("your-principal-id-here");
   ```

## 🎯 Usage

### Local Development

1. **Start the local replica**
   ```bash
   dfx start --clean --background
   ```

2. **Deploy canisters**
   ```bash
   dfx deploy
   ```

> **Important:** If deploying for the first time, you need to charge the canister with tokens before users can claim from the faucet. See detailed steps in `instructions.md`.

3. **Start the frontend development server**
   ```bash
   npm start
   ```

4. **Access the application**
   
   Open your browser and navigate to:
   ```
   http://localhost:3000
   ```

### Production Deployment

   For complete deployment steps refer to `instructions.md`.

## ⚠️ Important Authentication Note

**This application uses Internet Identity for authentication.** Due to the authentication flow and security requirements:

- **Full functionality works only on deployed canisters** (either local replica or IC mainnet)
- **Internet Identity authentication requires HTTPS** and specific domain configurations
- **For local testing without authentication:**
  - You can modify `src/token_frontend/src/main.jsx` to bypass authentication
  - Remove or comment out the AuthClient login flow
  - Directly render the App component
  
  Example for local testing:
  ```jsx
  // Simplified version without authentication
  import React from 'react';
  import ReactDOM from 'react-dom/client';
  import App from './components/App';
  import './index.scss';

  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
  ```

  **Note:** Without authentication, features like `Faucet` and `Transfer` will not work correctly as they rely on the authenticated user's identity.

## 🎮 How to Use

### 1. Claim Free Tokens (Faucet)
- Click the "Gimme gimme" button in the Faucet section
- Authenticate with Internet Identity (if not already logged in)
- Receive 10,000 DRP tokens (one-time claim)

### 2. Check Balance
- Enter any Principal ID in the "Check account token balance" field
- Click "Check Balance"
- View the token balance for that account

### 3. Transfer Tokens
- Enter the recipient's Principal ID in the "To Account" field
- Enter the amount of tokens to transfer
- Click "Transfer"
- Tokens will be transferred from your account to the recipient

## 🔐 Smart Contract Details

### Token Information
- **Token Symbol**: DRP (DropCoin)
- **Total Supply**: 1,000,000,000 DRP
- **Faucet Amount**: 10,000 DRP per claim

### Key Functions

#### `balanceOf(who: Principal) -> Nat`
Returns the token balance of a given Principal ID.

#### `getSymbol() -> Text`
Returns the token symbol ("DRP").

#### `payOut() -> Text`
Allows users to claim 10,000 tokens once. Returns "Already claimed" for subsequent attempts.

#### `transfer(to: Principal, amount: Nat) -> Text`
Transfers tokens from the caller to the specified Principal. Returns:
- "Insufficient funds" if balance is too low
- "Transfer successful" on success

### Upgrade Persistence
The contract uses `preupgrade` and `postupgrade` hooks to maintain state across canister upgrades, ensuring no token balances are lost.

## 🗂️ Environment Variables

The `.env` file contains:
- DFX configuration variables (auto-generated)
- Canister IDs (auto-generated)
- **OWNER_PRINCIPAL_ID**: Your Principal ID (add manually)

## 🧪 Testing

### Manual Testing Steps

1. **Test Faucet**
   - Deploy locally
   - Claim tokens
   - Verify button becomes disabled after first claim

2. **Test Balance**
   - Use your Principal ID to check balance
   - Verify it shows 10,000 after claiming

3. **Test Transfer**
   - Create a second Principal or use a test Principal
   - Transfer tokens
   - Check both balances to verify transfer

## 🔒 Security Considerations

- **Principal ID Privacy**: Store your Principal ID in `.env` and never commit it to version control
- **Authentication**: The app uses Internet Identity for secure, decentralized authentication
- **Smart Contract**: The backend is immutable once deployed; test thoroughly before mainnet deployment

## 📄 License

This project is open source and available for educational purposes.

---

**Note**: This is a demo project for learning ICP development. For production use, additional security audits and testing are recommended.
