# Customer Information Management System

A comprehensive web-based customer information management system with full CRUD operations, built with React frontend, Node.js backend, and AWS DynamoDB for data persistence.

## Features

- **Complete CRUD Operations**: Create, read, update, and delete customer records
- **Customer Data Management**: Store name, email, phone, address, and registration date
- **Responsive Web Interface**: Modern React-based user interface
- **Data Validation**: Client and server-side validation for data integrity
- **AWS Integration**: DynamoDB for scalable data storage
- **RESTful API**: Well-designed API endpoints following REST principles

## Project Structure

```
customer-management-system/
├── specs/                    # Project specifications
│   ├── requirements.md       # User stories and acceptance criteria
│   ├── design.md            # Technical architecture and design
│   └── tasks.md             # Implementation plan and tasks
├── src/                     # Backend source code
├── frontend/                # React frontend application
├── cdk-app/                 # AWS CDK infrastructure code
├── tests/                   # Test files
├── pricing/                 # Cost analysis and pricing information
├── generated-diagrams/      # Architecture and sequence diagrams
├── qr-code/                # QR codes for easy access
└── README.md               # This file
```

## Technology Stack

### Frontend
- React.js with modern hooks
- CSS modules for styling
- Fetch API for HTTP requests
- React Router for navigation

### Backend
- Node.js with Express.js
- RESTful API design
- Input validation middleware
- Comprehensive error handling

### Database
- Amazon DynamoDB
- Single table design with GSI
- On-demand billing mode
- UUID-based primary keys

### Infrastructure
- AWS CDK for infrastructure as code
- IAM roles and policies
- CloudWatch for monitoring and logging

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- AWS CLI configured with appropriate credentials
- AWS CDK CLI installed globally

### Installation
1. Clone the repository
2. Install dependencies for backend and frontend
3. Deploy AWS infrastructure using CDK
4. Start the development servers

### Development Workflow
1. Review specifications in the `specs/` directory
2. Follow the implementation plan in `tasks.md`
3. Run tests regularly during development
4. Use the provided validation and error handling patterns

## API Endpoints

- `GET /api/customers` - Retrieve all customers
- `GET /api/customers/:id` - Retrieve specific customer
- `POST /api/customers` - Create new customer
- `PUT /api/customers/:id` - Update existing customer
- `DELETE /api/customers/:id` - Delete customer

## Testing

The project includes comprehensive testing at multiple levels:
- Unit tests for individual components and functions
- Integration tests for API endpoints
- End-to-end tests for complete user workflows
- Manual testing procedures for quality assurance

## Documentation

Detailed documentation is available in the `specs/` directory:
- **requirements.md**: Complete user stories and acceptance criteria
- **design.md**: Technical architecture and implementation details
- **tasks.md**: Step-by-step implementation plan

## Contributing

Follow the spec-driven development approach:
1. Review existing specifications
2. Update specifications for new features
3. Implement following the task breakdown
4. Ensure all tests pass
5. Update documentation as needed
