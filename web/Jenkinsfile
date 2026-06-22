pipeline {
    agent any

    environment {
        // Node version expected by the project (as per package.json volta config)
        NODE_VERSION = '22.19.0'
        PNPM_VERSION = '10.19.0'
        
        // Disable turbo's global cache in CI to avoid permission issues, 
        // rely on local cache or configured remote cache
        TURBO_TEAM = ''
        TURBO_TOKEN = ''
    }

    stages {
        stage('Setup Environment') {
            steps {
                script {
                    echo "Setting up Node.js and PNPM..."
                    // This assumes the Jenkins agent has NodeJS installed or can install it.
                    // If you are using the NodeJS Jenkins Plugin, you can uncomment the line below:
                    // tools { nodejs "NodeJS 22" } 
                    
                    // Enable corepack for pnpm support
                    sh 'npm install -g corepack || true'
                    sh 'corepack enable'
                    sh "corepack prepare pnpm@${PNPM_VERSION} --activate"
                }
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'pnpm install --frozen-lockfile'
            }
        }

        stage('Generate Clients') {
            steps {
                // Generate Prisma client and any other auto-generated code
                sh 'pnpm run generate'
            }
        }

        stage('Lint & Type Check') {
            steps {
                // Using turbo to run linting and type checking across the monorepo
                sh 'pnpm turbo lint'
                sh 'pnpm turbo type-check'
            }
        }

        stage('Build') {
            steps {
                // Build the web frontend and api backend
                sh 'pnpm turbo build'
            }
        }

        stage('Test') {
            steps {
                // Run tests if any are defined
                sh 'pnpm turbo test'
            }
        }

        stage('Docker Image Build') {
            steps {
                script {
                    echo "Building Docker Image..."
                    // Builds the API docker image defined in the root Dockerfile
                    sh 'docker build -t zenon-api:latest -f Dockerfile .'
                }
            }
        }

        stage('Deploy (Local/Compose)') {
            // This is a basic deployment step assuming Jenkins runs on the same host
            // or has access to the Docker socket to spin up the docker-compose.prod.yml.
            // Adjust this if deploying to a remote server via SSH.
            steps {
                script {
                    echo "Deploying via Docker Compose..."
                    
                    // Note: You must ensure that .env.production exists on the deployment target.
                    // For Jenkins, you might use credentials binding to create it on the fly:
                    /*
                    withCredentials([string(credentialsId: 'zenon_postgres_password', variable: 'DB_PASS'),
                                     string(credentialsId: 'zenon_redis_password', variable: 'REDIS_PASS'),
                                     string(credentialsId: 'zenon_jwt_secret', variable: 'JWT_SEC')]) {
                        sh """
                        echo "POSTGRES_PASSWORD=${DB_PASS}" > .env.production
                        echo "REDIS_PASSWORD=${REDIS_PASS}" >> .env.production
                        echo "JWT_SECRET=${JWT_SEC}" >> .env.production
                        """
                    }
                    */

                    // Warning: The below command assumes .env.production is already present.
                    // If it is not, the deployment will fail or use default unsafe passwords.
                    sh 'docker compose -f docker-compose.prod.yml --env-file .env.production up -d'
                }
            }
        }
    }

    post {
        always {
            echo "Pipeline execution finished."
            // Archive test results or artifacts here if needed
        }
        success {
            echo "Build and Deployment Successful!"
        }
        failure {
            echo "Build or Deployment Failed!"
            // Optionally add notification steps here (Slack, Email, etc.)
        }
    }
}
