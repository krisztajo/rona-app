Clinic Platform - Starter

This workspace contains a full starter for a serverless medical clinic platform (Angular frontend + NestJS GraphQL backend) designed for deployment to AWS Lambda via Serverless Framework.

Structure:
- backend/  (NestJS + GraphQL, Serverless config)
- frontend/ (Angular minimal starter)

Quick start (PowerShell):
1. Install CLIs: npm install -g @nestjs/cli @angular/cli serverless
2. Configure AWS: aws configure
3. Backend: cd backend; npm install; npm run build
4. Frontend: cd frontend; npm install; npm start

See each folder README for details.
