# React SQE CI/CD Project (Grade Calculator)

## Overview
A React application automated with GitHub, Jenkins Multibranch CI, SonarQube Quality Gates, and Docker Parameterized CD.

## Local Setup & Testing
1. Install dependencies: `npm ci`
2. Run unit tests: `npm test`
3. Generate LCOV coverage: `npm run test:coverage`
4. Build production bundle: `npm run build`
5. Run dependency audit: `npm audit`

## Branch Strategy
- `feature/<name>`: Runs Checkout, Install & Test, and Coverage.
- `develop`: Runs Checkout, Install & Test, Coverage, and Build.
- `main`: Runs full pipeline including SonarQube Analysis, Quality Gate (>= 80% coverage), Build, and Artifact Archiving (`react-app-<BUILD_NUMBER>.tar.gz`).

## CD Pipeline
The `react-cd-deploy` pipeline accepts `CI_BUILD_NUMBER` and `ENVIRONMENT` (`DEV`: 8081, `TEST`: 8082, `ACC`: 8083, `PROD`: 8084) to deploy the pre-built CI artifact in Docker.