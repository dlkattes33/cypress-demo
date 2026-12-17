pipeline {
  agent any
  
  tools { nodejs "Node22" }

  options {
        ansiColor('xterm')}
  

  stages {
    stage('Install Dependencies') {
      steps { sh 'npm ci' }
    }
    stage('Browser Check') {
      steps {
        sh 'google-chrome --version'
        sh 'npx cypress info'
      }
  }
    stage('Network Test') {
      steps {
        sh 'curl -I https://example.cypress.io/commands/cookies'
      }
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
    sh '''
      mkdir -p cypress/results

      # Remove JUnit reports from previous builds
      rm -f cypress/results/*.xml

      # Run Cypress in headless Chrome
      npx cypress run \
        --browser chrome \
        --reporter junit \
        --reporter-options "mochaFile=cypress/results/results-[hash].xml,toConsole=false"
    '''
     }
   }
  }
  post {
    always {
      archiveArtifacts artifacts: 'cypress/screenshots/**, cypress/videos/**, cypress/results/*.xml', allowEmptyArchive: false
      junit testResults: 'cypress/results/*.xml', allowEmptyResults: false
    }
  }
}