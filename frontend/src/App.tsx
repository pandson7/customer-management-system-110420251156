import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import CustomerList from './components/CustomerList';
import CustomerForm from './components/CustomerForm';
import CustomerDetails from './components/CustomerDetails';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <header className="App-header">
          <nav>
            <Link to="/" className="nav-link">Customer List</Link>
            <Link to="/create" className="nav-link">Add Customer</Link>
          </nav>
          <h1>Customer Management System</h1>
        </header>
        
        <main className="App-main">
          <Routes>
            <Route path="/" element={<CustomerList />} />
            <Route path="/create" element={<CustomerForm />} />
            <Route path="/edit/:id" element={<CustomerForm />} />
            <Route path="/customer/:id" element={<CustomerDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
