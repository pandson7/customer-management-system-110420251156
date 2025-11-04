const fetch = require('node-fetch');

const API_BASE = 'http://localhost:8000/api';

async function testSystem() {
  console.log('🚀 Starting Customer Management System Tests...\n');

  try {
    // Test 1: Create Customer
    console.log('📝 Test 1: Creating a new customer...');
    const createResponse = await fetch(`${API_BASE}/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Test Customer',
        email: 'test@example.com',
        phone: '+15551234567',
        address: '123 Test Street, Test City, TS 12345',
        registrationDate: new Date().toISOString()
      })
    });
    
    const createData = await createResponse.json();
    if (createData.success) {
      console.log('✅ Customer created successfully');
      console.log(`   Customer ID: ${createData.data.customerId}`);
    } else {
      throw new Error('Failed to create customer');
    }

    const customerId = createData.data.customerId;

    // Test 2: Get All Customers
    console.log('\n📋 Test 2: Retrieving all customers...');
    const getAllResponse = await fetch(`${API_BASE}/customers`);
    const getAllData = await getAllResponse.json();
    
    if (getAllData.success && getAllData.data.length > 0) {
      console.log(`✅ Retrieved ${getAllData.data.length} customers`);
    } else {
      throw new Error('Failed to retrieve customers');
    }

    // Test 3: Get Specific Customer
    console.log('\n🔍 Test 3: Retrieving specific customer...');
    const getOneResponse = await fetch(`${API_BASE}/customers/${customerId}`);
    const getOneData = await getOneResponse.json();
    
    if (getOneData.success && getOneData.data.customerId === customerId) {
      console.log('✅ Customer retrieved successfully');
      console.log(`   Name: ${getOneData.data.name}`);
    } else {
      throw new Error('Failed to retrieve specific customer');
    }

    // Test 4: Update Customer
    console.log('\n✏️  Test 4: Updating customer...');
    const updateResponse = await fetch(`${API_BASE}/customers/${customerId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Updated Test Customer',
        email: 'test@example.com',
        phone: '+15559876543',
        address: '456 Updated Street, Updated City, UP 67890',
        registrationDate: getOneData.data.registrationDate
      })
    });
    
    const updateData = await updateResponse.json();
    if (updateData.success && updateData.data.name === 'Updated Test Customer') {
      console.log('✅ Customer updated successfully');
      console.log(`   New name: ${updateData.data.name}`);
    } else {
      throw new Error('Failed to update customer');
    }

    // Test 5: Validation Test (Invalid Email)
    console.log('\n🛡️  Test 5: Testing validation (invalid email)...');
    const validationResponse = await fetch(`${API_BASE}/customers`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Invalid Customer',
        email: 'invalid-email',
        phone: '+1-555-0000',
        address: 'Test Address'
      })
    });
    
    const validationData = await validationResponse.json();
    if (!validationData.success && validationData.errors) {
      console.log('✅ Validation working correctly');
      console.log(`   Error: ${validationData.errors[0]}`);
    } else {
      throw new Error('Validation should have failed');
    }

    // Test 6: Delete Customer
    console.log('\n🗑️  Test 6: Deleting customer...');
    const deleteResponse = await fetch(`${API_BASE}/customers/${customerId}`, {
      method: 'DELETE'
    });
    
    const deleteData = await deleteResponse.json();
    if (deleteData.success) {
      console.log('✅ Customer deleted successfully');
    } else {
      throw new Error('Failed to delete customer');
    }

    // Test 7: Verify Deletion
    console.log('\n🔍 Test 7: Verifying customer deletion...');
    const verifyResponse = await fetch(`${API_BASE}/customers/${customerId}`);
    const verifyData = await verifyResponse.json();
    
    if (!verifyData.success && verifyResponse.status === 404) {
      console.log('✅ Customer deletion verified');
    } else {
      throw new Error('Customer should not exist after deletion');
    }

    console.log('\n🎉 All tests passed! Customer Management System is working correctly.');
    
  } catch (error) {
    console.error(`❌ Test failed: ${error.message}`);
    process.exit(1);
  }
}

testSystem();
