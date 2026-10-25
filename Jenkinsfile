pipeline {
  agent any
  tools { nodejs "Node20" }

  stages {
    stage('Install Dependencies') {
      steps { sh 'npm ci' }
    }
    stage('Diagnose Cypress') {
      steps {
        sh 'node -v && npm -v'
        sh 'npx cypress install'
        sh 'npx cypress verify'
      }
    }
    stage('Run Cypress Tests') {
      steps {
        sh 'npx cypress run --reporter junit --reporter-options "mochaFile=cypress/results/results-[hash].xml,toConsole=false"'
      }
    }
  }
  post {
    always {
      archiveArtifacts artifacts: 'cypress/screenshots/**, cypress/videos/**, cypress/results/*.xml', allowEmptyArchive: true
      junit testResults: 'cypress/results/*.xml', allowEmptyResults: true
    }
  }
}