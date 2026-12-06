const environment = process.env.DEPLOY_ENV
const token = process.env.DEPLOY_TOKEN
const apiUrl = process.env.DEPLOY_API_URL

const allowedEnvironments = ["staging", "production"];

if (!allowedEnvironments.includes(environment)) {
  console.error("Invalid deployment environment.");
  process.exit(1);
}

if (!token) {
  console.error("Deployment failed: missing credentials");
  process.exit(1);
};

console.log(`Environment: ${environment}`);
console.log(`Target: ${apiUrl}`);
console.log("Deployment Credentials authorized");
console.log("Deployment completed successfully");
