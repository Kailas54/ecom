import React from 'react';
import StorePage from './components/store/StorePage';
import './index.css';

import useStore from './hooks/useStore';

function App() {
  React.useEffect(() => {
    useStore.getState().clearCart();
  }, []);

  return (
    <div className="app-container">
      <StorePage />
    </div>
  );
}

export default App;
