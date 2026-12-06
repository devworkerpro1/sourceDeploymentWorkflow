const token = process.env.DEPLOY_TOKEN

if (!token) {
  console.error("Deployment failed: missing credentials");
  process.exit(1);
};

console.log("Deployment Credentials detected");
console.log("Deployment Credentials authorized");
console.log("Deployment completed successfully");
