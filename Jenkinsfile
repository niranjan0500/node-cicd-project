pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Restart App') {
            steps {
                sh 'pm2 restart node-app || pm2 start app.js --name node-app'
            }
        }
    }
}
