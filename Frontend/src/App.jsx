import React from 'react';
import RegisterStudent from './components/RegisterStudent';
import AddBook from './components/AddBook';
import IssueReturn from './components/IssueReturn';

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Smart Track - Library Module</h1>
      <div style={{ display: 'flex', gap: 20 }}>
        <div style={{ flex: 1 }}>
          <RegisterStudent />
          <hr />
          <AddBook />
        </div>
        <div style={{ flex: 1 }}>
          <IssueReturn />
        </div>
      </div>
    </div>
  );
}

export default App;
