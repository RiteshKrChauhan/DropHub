import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './components/App';
import './index.scss';
import { AuthClient } from '@dfinity/auth-client';

(async () => {
  const authClient = await AuthClient.create();
  if (await authClient.isAuthenticated()) {
    renderApp();
  } else {
    await authClient.login({
      identityProvider: "https://identity.ic0.app/#authorize",
      onSuccess: renderApp,
    });
  }
})();

function renderApp() {
  ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}