# Customer Management System - AWS Architecture Diagram

## Generated Diagram
- **File**: `customer-management-system-architecture.png`
- **Location**: `/home/pandson/echo-architect-artifacts/customer-management-system-110420251156/generated-diagrams/`

## Architecture Overview

The diagram illustrates a full-stack customer management system with the following components:

### Frontend Layer
- **React.js Application** (Port 3000)
  - Modern React hooks and functional components
  - CSS modules for styling
  - Fetch API for backend communication

### Backend Layer
- **Express.js Server** (Port 8000)
  - RESTful API endpoints for CRUD operations
  - Input validation middleware
  - Centralized error handling

### AWS Services
- **DynamoDB Table**: `CustomerRecords`
  - Partition Key: `customerId` (UUID)
  - Stores customer data in JSON format
- **Global Secondary Index**: `email-index`
  - Enables unique email constraint validation
  - Partition Key: `email`

### Optional AWS Infrastructure
- **Lambda Functions**: Alternative serverless backend
- **API Gateway**: REST API management layer
- **CloudWatch**: Logging and monitoring
- **IAM Role**: Service role for DynamoDB access

## Data Flow

1. **Primary Flow**: User → React App → Express Server → DynamoDB
2. **Alternative Flow**: User → React App → API Gateway → Lambda → DynamoDB
3. **Monitoring**: Express Server → CloudWatch (logs and metrics)

## Key Features Represented

- **CRUD Operations**: Full customer lifecycle management
- **Data Validation**: Email uniqueness via GSI
- **Scalability**: Optional serverless architecture
- **Monitoring**: CloudWatch integration for observability
- **Security**: IAM role-based access control

## Technical Specifications

- **Database**: DynamoDB with on-demand billing
- **API Design**: RESTful endpoints following HTTP standards
- **Security**: Input validation and proper error handling
- **Performance**: Connection pooling and pagination support
