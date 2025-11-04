const express = require('express');
const cors = require('cors');
const { DynamoDBClient } = require('@aws-sdk/client-dynamodb');
const { DynamoDBDocumentClient, PutCommand, GetCommand, ScanCommand, UpdateCommand, DeleteCommand, QueryCommand } = require('@aws-sdk/lib-dynamodb');
const { v4: uuidv4 } = require('uuid');

const app = express();
const port = 8000;

// DynamoDB setup
const client = new DynamoDBClient({ region: 'us-east-1' });
const docClient = DynamoDBDocumentClient.from(client);
const TABLE_NAME = 'CustomerRecords110420251156';

// Middleware
app.use(cors());
app.use(express.json());

// Validation functions
const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

const validatePhone = (phone) => {
  const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
  return phoneRegex.test(phone.replace(/[\s\-\(\)]/g, ''));
};

const validateCustomer = (customer) => {
  const errors = [];
  
  if (!customer.name || customer.name.trim().length === 0) {
    errors.push('Name is required');
  }
  
  if (!customer.email || !validateEmail(customer.email)) {
    errors.push('Valid email is required');
  }
  
  if (!customer.phone || !validatePhone(customer.phone)) {
    errors.push('Valid phone number is required');
  }
  
  if (!customer.address || customer.address.trim().length === 0) {
    errors.push('Address is required');
  }
  
  return errors;
};

// Routes

// GET /api/customers - Get all customers
app.get('/api/customers', async (req, res) => {
  try {
    const command = new ScanCommand({
      TableName: TABLE_NAME
    });
    
    const result = await docClient.send(command);
    
    res.json({
      success: true,
      data: result.Items || []
    });
  } catch (error) {
    console.error('Error fetching customers:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch customers'
    });
  }
});

// GET /api/customers/:id - Get specific customer
app.get('/api/customers/:id', async (req, res) => {
  try {
    const command = new GetCommand({
      TableName: TABLE_NAME,
      Key: {
        customerId: req.params.id
      }
    });
    
    const result = await docClient.send(command);
    
    if (!result.Item) {
      return res.status(404).json({
        success: false,
        error: 'Customer not found'
      });
    }
    
    res.json({
      success: true,
      data: result.Item
    });
  } catch (error) {
    console.error('Error fetching customer:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch customer'
    });
  }
});

// POST /api/customers - Create new customer
app.post('/api/customers', async (req, res) => {
  try {
    const validationErrors = validateCustomer(req.body);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        errors: validationErrors
      });
    }

    // Check if email already exists
    const emailCheckCommand = new QueryCommand({
      TableName: TABLE_NAME,
      IndexName: 'email-index',
      KeyConditionExpression: 'email = :email',
      ExpressionAttributeValues: {
        ':email': req.body.email
      }
    });

    const emailCheck = await docClient.send(emailCheckCommand);
    if (emailCheck.Items && emailCheck.Items.length > 0) {
      return res.status(400).json({
        success: false,
        errors: ['Email already exists']
      });
    }

    const customerId = uuidv4();
    const now = new Date().toISOString();
    
    const customer = {
      customerId,
      name: req.body.name.trim(),
      email: req.body.email.trim().toLowerCase(),
      phone: req.body.phone.trim(),
      address: req.body.address.trim(),
      registrationDate: req.body.registrationDate || now,
      createdAt: now,
      updatedAt: now
    };

    const command = new PutCommand({
      TableName: TABLE_NAME,
      Item: customer
    });

    await docClient.send(command);

    res.status(201).json({
      success: true,
      data: customer
    });
  } catch (error) {
    console.error('Error creating customer:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to create customer'
    });
  }
});

// PUT /api/customers/:id - Update customer
app.put('/api/customers/:id', async (req, res) => {
  try {
    const validationErrors = validateCustomer(req.body);
    if (validationErrors.length > 0) {
      return res.status(400).json({
        success: false,
        errors: validationErrors
      });
    }

    // Check if customer exists
    const getCommand = new GetCommand({
      TableName: TABLE_NAME,
      Key: {
        customerId: req.params.id
      }
    });

    const existingCustomer = await docClient.send(getCommand);
    if (!existingCustomer.Item) {
      return res.status(404).json({
        success: false,
        error: 'Customer not found'
      });
    }

    // Check if email already exists (excluding current customer)
    if (req.body.email.toLowerCase() !== existingCustomer.Item.email) {
      const emailCheckCommand = new QueryCommand({
        TableName: TABLE_NAME,
        IndexName: 'email-index',
        KeyConditionExpression: 'email = :email',
        ExpressionAttributeValues: {
          ':email': req.body.email.trim().toLowerCase()
        }
      });

      const emailCheck = await docClient.send(emailCheckCommand);
      if (emailCheck.Items && emailCheck.Items.length > 0) {
        return res.status(400).json({
          success: false,
          errors: ['Email already exists']
        });
      }
    }

    const updatedCustomer = {
      ...existingCustomer.Item,
      name: req.body.name.trim(),
      email: req.body.email.trim().toLowerCase(),
      phone: req.body.phone.trim(),
      address: req.body.address.trim(),
      registrationDate: req.body.registrationDate || existingCustomer.Item.registrationDate,
      updatedAt: new Date().toISOString()
    };

    const command = new PutCommand({
      TableName: TABLE_NAME,
      Item: updatedCustomer
    });

    await docClient.send(command);

    res.json({
      success: true,
      data: updatedCustomer
    });
  } catch (error) {
    console.error('Error updating customer:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to update customer'
    });
  }
});

// DELETE /api/customers/:id - Delete customer
app.delete('/api/customers/:id', async (req, res) => {
  try {
    // Check if customer exists
    const getCommand = new GetCommand({
      TableName: TABLE_NAME,
      Key: {
        customerId: req.params.id
      }
    });

    const existingCustomer = await docClient.send(getCommand);
    if (!existingCustomer.Item) {
      return res.status(404).json({
        success: false,
        error: 'Customer not found'
      });
    }

    const command = new DeleteCommand({
      TableName: TABLE_NAME,
      Key: {
        customerId: req.params.id
      }
    });

    await docClient.send(command);

    res.json({
      success: true,
      message: 'Customer deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting customer:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to delete customer'
    });
  }
});

app.listen(port, () => {
  console.log(`Customer Management API running on port ${port}`);
});
