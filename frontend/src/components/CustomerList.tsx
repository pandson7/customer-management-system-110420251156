import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Customer } from '../types/Customer';

const CustomerList: React.FC = () => {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchCustomers();
  }, []);

  const fetchCustomers = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8000/api/customers');
      const data = await response.json();
      
      if (data.success) {
        setCustomers(data.data);
      } else {
        setError('Failed to fetch customers');
      }
    } catch (err) {
      setError('Error connecting to server');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (customerId: string) => {
    if (!window.confirm('Are you sure you want to delete this customer?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:8000/api/customers/${customerId}`, {
        method: 'DELETE',
      });
      
      const data = await response.json();
      
      if (data.success) {
        setCustomers(customers.filter(c => c.customerId !== customerId));
        alert('Customer deleted successfully');
      } else {
        alert('Failed to delete customer');
      }
    } catch (err) {
      alert('Error deleting customer');
    }
  };

  if (loading) return <div className="loading">Loading customers...</div>;
  if (error) return <div className="error">Error: {error}</div>;

  return (
    <div className="customer-list">
      <h2>Customer List</h2>
      
      {customers.length === 0 ? (
        <div className="no-customers">
          <p>No customers found.</p>
          <Link to="/create" className="btn btn-primary">Add First Customer</Link>
        </div>
      ) : (
        <div className="table-container">
          <table className="customers-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Registration Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {customers.map((customer) => (
                <tr key={customer.customerId}>
                  <td>{customer.name}</td>
                  <td>{customer.email}</td>
                  <td>{customer.phone}</td>
                  <td>{new Date(customer.registrationDate).toLocaleDateString()}</td>
                  <td className="actions">
                    <Link to={`/customer/${customer.customerId}`} className="btn btn-info">View</Link>
                    <Link to={`/edit/${customer.customerId}`} className="btn btn-warning">Edit</Link>
                    <button 
                      onClick={() => handleDelete(customer.customerId)}
                      className="btn btn-danger"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default CustomerList;
