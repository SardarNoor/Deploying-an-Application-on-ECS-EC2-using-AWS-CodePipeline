
# CI/CD Deployment of a Containerized Application on AWS ECS (EC2)

This repository contains an end-to-end implementation of a **CI/CD pipeline** for deploying a **containerized Node.js application** on **Amazon ECS (EC2 launch type)** using **AWS-native services**.  
The project demonstrates a production-oriented DevOps workflow covering build automation, image management, secure deployments, and load-balanced application access.

---

## Architecture Overview

The following diagram represents the complete system architecture, including CI/CD flow, container orchestration, networking, and traffic routing.

![Architecture Diagram](TASK7.PNG)

---

## Architecture Summary

The architecture follows a layered approach:

- **Source Control:** GitHub repository containing application code, Dockerfile, and build configuration  
- **CI/CD Orchestration:** AWS CodePipeline managing Source → Build → Deploy stages  
- **Build System:** AWS CodeBuild for Docker image build and push  
- **Container Registry:** Amazon ECR for storing versioned Docker images  
- **Runtime Platform:** Amazon ECS (EC2 launch type) running containers on EC2 instances  
- **Load Balancing:** Application Load Balancer routing traffic to healthy ECS tasks  
- **Networking:** Public subnets for ALB, private subnets for ECS compute  

---

## CI/CD Workflow

1. Code is pushed to the `main` branch in GitHub  
2. AWS CodePipeline is triggered via CodeStar Connections  
3. CodeBuild builds the Docker image and pushes it to Amazon ECR  
4. `imagedefinitions.json` is generated for ECS deployment  
5. ECS service updates tasks using the new image  
6. Application Load Balancer routes traffic to healthy containers  

---

## AWS Services Used

- Amazon ECS (EC2 launch type)
- Amazon EC2 (ECS-optimized AMI)
- Application Load Balancer (ALB)
- Amazon ECR
- AWS CodePipeline
- AWS CodeBuild
- AWS IAM
- Amazon CloudWatch
- AWS CodeStar Connections
- Amazon VPC (public & private subnets)

---

## Application Details

- **Runtime:** Node.js
- **Container Port:** 3000
- **Health Check Endpoint:** `/health`
- **Deployment Type:** Rolling update with automatic rollback
- **Launch Type:** ECS EC2

---

## Repository Structure

```

.
├── Dockerfile
├── buildspec.yml
├── package.json
├── src/
│   └── application source code
├── TASK7.PNG
Task7.pdf
└── README.md

```

---

## Key Features

- Fully automated CI/CD pipeline
- Secure, IAM-based authentication (no hardcoded credentials)
- Private container registry with versioned images
- Load-balanced and health-checked deployments
- Automatic rollback on failed deployments
- Production-aligned AWS architecture

---

## How to Run the Application

Once deployed successfully, the application is accessible via the **Application Load Balancer DNS name**:

```

http://<ALB-DNS-NAME>

```

Health check endpoint:

```

http://<ALB-DNS-NAME>/health

```

---

## Learning Outcomes

This project demonstrates hands-on experience with:

- ECS EC2 container orchestration
- Docker image lifecycle management
- CI/CD automation using AWS-native tools
- Secure IAM role design
- Debugging ECS deployment and resource issues
- Designing scalable and reliable AWS architectures

---

## Conclusion

This repository represents a complete, production-style CI/CD implementation on AWS.  
It showcases practical DevOps skills, real-world troubleshooting, and a strong understanding of AWS container-based deployment patterns.

---

```

---

