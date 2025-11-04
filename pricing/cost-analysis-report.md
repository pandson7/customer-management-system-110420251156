# Customer Management System Cost Analysis Estimate Report

## Service Overview

Customer Management System is a fully managed, serverless service that allows you to This project uses multiple AWS services.. This service follows a pay-as-you-go pricing model, making it cost-effective for various workloads.

## Pricing Model

This cost analysis estimate is based on the following pricing model:
- **ON DEMAND** pricing (pay-as-you-go) unless otherwise specified
- Standard service configurations without reserved capacity or savings plans
- No caching or optimization techniques applied

## Assumptions

- Standard ON DEMAND pricing model for all services
- US East (N. Virginia) region for all resources
- Customer records average 2KB per item
- Global Secondary Index on email field
- Basic CloudWatch monitoring enabled
- No advanced features like DynamoDB Streams or Point-in-Time Recovery
- Development/testing workload patterns

## Limitations and Exclusions

- Data transfer costs between regions
- Lambda function costs (if serverless backend chosen)
- API Gateway costs (if REST API management used)
- Development and maintenance costs
- SSL certificate costs
- Domain registration costs
- Backup storage beyond standard retention

## Cost Breakdown

### Unit Pricing Details

| Service | Resource Type | Unit | Price | Free Tier |
|---------|--------------|------|-------|------------|
| Amazon DynamoDB - Standard Storage | Storage | GB-month (first 25GB), $0.25 per GB-month (beyond 25GB) | $0.00 | First 25 GB-months free, then $0.25 per GB-month |
| Amazon DynamoDB - Read Requests | Read Requests | million read request read requests | $0.125 | No free tier for request units |
| Amazon DynamoDB - Write Requests | Write Requests | million write request write requests | $0.625 | No free tier for request units |
| Amazon CloudWatch - Basic Monitoring | Metrics | metric-month (first 10K), $0.10 per metric-month (10K-250K) | $0.30 | First 10 metrics free, then tiered pricing |

### Cost Calculation

| Service | Usage | Calculation | Monthly Cost |
|---------|-------|-------------|-------------|
| Amazon DynamoDB - Standard Storage | Customer records storage with 25GB free tier (Low Usage: 5GB storage (within free tier), Medium Usage: 35GB storage (10GB beyond free tier), High Usage: 75GB storage (50GB beyond free tier)) | Low: $0.00, Medium: $0.25 × 10GB = $2.50, High: $0.25 × 50GB = $12.50 | $0.00 - $12.50/month |
| Amazon DynamoDB - Read Requests | Customer data retrieval operations (Low Usage: 100K read requests/month, Medium Usage: 1M read requests/month, High Usage: 50M read requests/month) | Low: $0.125 × 0.1M = $0.01, Medium: $0.125 × 1M = $0.13, High: $0.125 × 50M = $6.25 | $0.01 - $6.25/month |
| Amazon DynamoDB - Write Requests | Customer data creation and updates (Low Usage: 100K write requests/month, Medium Usage: 1M write requests/month, High Usage: 50M write requests/month) | Low: $0.625 × 0.1M = $0.06, Medium: $0.625 × 1M = $0.63, High: $0.625 × 50M = $31.25 | $0.06 - $31.25/month |
| Amazon CloudWatch - Basic Monitoring | DynamoDB metrics and application monitoring (Low Usage: 5 metrics (within free tier), Medium Usage: 15 metrics, High Usage: 40 metrics) | Low: $0.00, Medium: $0.30 × 5 = $1.50, High: $0.30 × 10 + $0.10 × 30 = $6.00 | $0.30 - $3.00/month |
| **Total** | **All services** | **Sum of all calculations** | **$0.37/month** |

### Free Tier

Free tier information by service:
- **Amazon DynamoDB - Standard Storage**: First 25 GB-months free, then $0.25 per GB-month
- **Amazon DynamoDB - Read Requests**: No free tier for request units
- **Amazon DynamoDB - Write Requests**: No free tier for request units
- **Amazon CloudWatch - Basic Monitoring**: First 10 metrics free, then tiered pricing

## Cost Scaling with Usage

The following table illustrates how cost estimates scale with different usage levels:

| Service | Low Usage | Medium Usage | High Usage |
|---------|-----------|--------------|------------|
| Amazon DynamoDB - Standard Storage | Varies | Varies | Varies |
| Amazon DynamoDB - Read Requests | $0/month | $0/month | $0/month |
| Amazon DynamoDB - Write Requests | $0/month | $0/month | $0/month |
| Amazon CloudWatch - Basic Monitoring | $0/month | $0/month | $0/month |

### Key Cost Factors

- **Amazon DynamoDB - Standard Storage**: Customer records storage with 25GB free tier
- **Amazon DynamoDB - Read Requests**: Customer data retrieval operations
- **Amazon DynamoDB - Write Requests**: Customer data creation and updates
- **Amazon CloudWatch - Basic Monitoring**: DynamoDB metrics and application monitoring

## Projected Costs Over Time

The following projections show estimated monthly costs over a 12-month period based on different growth patterns:

Base monthly cost calculation:

| Service | Monthly Cost |
|---------|-------------|
| Amazon DynamoDB - Read Requests | $0.01 |
| Amazon DynamoDB - Write Requests | $0.06 |
| Amazon CloudWatch - Basic Monitoring | $0.30 |
| **Total Monthly Cost** | **$0** |

| Growth Pattern | Month 1 | Month 3 | Month 6 | Month 12 |
|---------------|---------|---------|---------|----------|
| Steady | $0/mo | $0/mo | $0/mo | $0/mo |
| Moderate | $0/mo | $0/mo | $0/mo | $0/mo |
| Rapid | $0/mo | $0/mo | $0/mo | $1/mo |

* Steady: No monthly growth (1.0x)
* Moderate: 5% monthly growth (1.05x)
* Rapid: 10% monthly growth (1.1x)

## Detailed Cost Analysis

### Pricing Model

ON DEMAND


### Exclusions

- Data transfer costs between regions
- Lambda function costs (if serverless backend chosen)
- API Gateway costs (if REST API management used)
- Development and maintenance costs
- SSL certificate costs
- Domain registration costs
- Backup storage beyond standard retention

### Recommendations

#### Immediate Actions

- Start with DynamoDB on-demand billing to optimize costs during development
- Monitor storage usage to stay within the 25GB free tier initially
- Implement efficient query patterns to minimize read/write request units
- Use DynamoDB Local for development to avoid charges during testing
#### Best Practices

- Consider switching to provisioned capacity if usage becomes predictable
- Implement caching strategies to reduce DynamoDB read requests
- Use batch operations for multiple item operations to reduce request units
- Monitor CloudWatch metrics to optimize application performance
- Set up billing alerts to track costs as usage scales



## Cost Optimization Recommendations

### Immediate Actions

- Start with DynamoDB on-demand billing to optimize costs during development
- Monitor storage usage to stay within the 25GB free tier initially
- Implement efficient query patterns to minimize read/write request units

### Best Practices

- Consider switching to provisioned capacity if usage becomes predictable
- Implement caching strategies to reduce DynamoDB read requests
- Use batch operations for multiple item operations to reduce request units

## Conclusion

By following the recommendations in this report, you can optimize your Customer Management System costs while maintaining performance and reliability. Regular monitoring and adjustment of your usage patterns will help ensure cost efficiency as your workload evolves.
