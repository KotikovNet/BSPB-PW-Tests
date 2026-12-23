pipeline {
    agent {
        label 'playwright'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        skipDefaultCheckout(true)

        timeout(time: 20, unit: 'MINUTES')

        buildDiscarder(
            logRotator(numToKeepStr: '15')
        )
    }

    environment {
        CI = 'true'
        PLAYWRIGHT_HTML_OPEN = 'never'
    }

    stages {

        stage('Checkout') {
            steps {
                deleteDir()
                checkout scm
            }
        }

        stage('Check environment') {
            steps {
                sh 'node --version'
                sh 'npm --version'
                sh 'git --version'
            }
        }

        stage('Install dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('TypeScript check') {
            steps {
                sh 'npm run typecheck'
            }
        }

        stage('Install Chromium') {
            steps {
                sh 'npx playwright install chromium'
            }
        }

        stage('Run Playwright tests') {
            steps {
                sh 'npm test'
            }
        }
    }

    post {

        always {
            archiveArtifacts(
                artifacts: 'playwright-report/**,test-results/**',
                allowEmptyArchive: true
            )
        }

        success {
            echo 'Все автотесты успешно пройдены!'
        }

        failure {
            echo 'Сборка завершилась с ошибкой.'
        }

        unstable {
            echo 'Обнаружены проблемы при выполнении тестов.'
        }
    }
}