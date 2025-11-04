import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { Customer } from '../types/Customer';

const CustomerDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (id) {
      fetchCustomer(id);
    }
  }, [id]);

  const fetchCustomer = async (customerId: string) => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:8000/api/customers/${customerId}`);
      const data = await response.json();
      
      if (data.success) {
        setCustomer(data.data);
      } else {
        setError('Customer not found');
      }
    } catch (err) {
      setError('Error loading customer');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!customer || !window.confirm('Are you sure you want to delete this customer?')) {
      return;
    }

    try {
      const response = await fetch(`http://localhost:8000/api/customers/${customer.customerId}`, {
        method: 'DELETE',
      });
      
      const data = await response.json();
      
      if (data.success) {
        alert('Customer deleted successfully');
        navigate('/');
      } else {
        alert('Failed to delete customer');
      }
    } catch (err) {
      alert('Error deleting customer');
    }
  };

  if (loading) return <div className="loading">Loading customer...</div>;
  if (error) return <div className="error">Error: {error}</div>;
  if (!customer) return <div className="error">Customer not found</div>;

  return (
    <div className="customer-details">
      <h2>Customer Details</h2>
      
      <div className="customer-info">
        <div className="info-group">
          <label>Name:</label>
          <span>{customer.name}</span>
        </div>
        
        <div className="info-group">
          <label>Email:</label>
          <span>{customer.email}</span>
        </div>
        
        <div className="info-group">
          <label>Phone:</label>
          <span>{customer.phone}</span>
        </div>
        
        <div className="info-group">
          <label>Address:</label>
          <span>{customer.address}</span>
        </div>
        
        <div className="info-group">
          <label>Registration Date:</label>
          <span>{new Date(customer.registrationDate).toLocaleDateString()}</span>
        </div>
        
        <div className="info-group">
          <label>Created:</label>
          <span>{new Date(customer.createdAt).toLocaleString()}</span>
        </div>
        
        <div className="info-group">
          <label>Last Updated:</label>
          <span>{new Date(customer.updatedAt).toLocaleString()}</span>
        </div>
      </div>

      <div className="actions">
        <Link to={`/edit/${customer.customerId}`} className="btn btn-warning">
          Edit Customer
        </Link>
        <button onClick={handleDelete} className="btn btn-danger">
          Delete Customer
        </button>
        <Link to="/" className="btn btn-secondary">
          Back to List
        </Link>
      </div>
    </div>
  );
};

export default CustomerDetails;
