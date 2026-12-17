/// <reference types="cypress" />

context('Misc', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io/commands/misc')
  })

  it('cy.task() - execute a Node.js task', () => {
    cy.task('echo', 'Jane Lane')
      .should('eq', 'Jane Lane')
  })

  it('cy.focused() - get the DOM element that has focus', () => {
    cy.get('.misc-form')
      .find('#name')
      .should('be.visible')
      .focus()

    cy.focused().should('have.id', 'name')

    cy.get('.misc-form')
      .find('#description')
      .should('be.visible')
      .focus()

    cy.focused().should('have.id', 'description')
  })

    context('Cypress.Screenshot', function () {
    it('cy.screenshot() - take a screenshot', () => {
      cy.screenshot('my-image')
    })

    it('Cypress.Screenshot.defaults() - change default config of screenshots', function () {
      Cypress.Screenshot.defaults({
        blackout: ['.foo'],
        capture: 'viewport',
        clip: { x: 0, y: 0, width: 200, height: 200 },
        scale: false,
        disableTimersAndAnimations: true,
        screenshotOnRunFailure: true,
        onBeforeScreenshot() {},
        onAfterScreenshot() {},
      })
    })
  })

  it('cy.wrap() - wrap an object', () => {
    cy.wrap({ foo: 'bar' })
      .should('have.property', 'foo')
      .and('include', 'bar')
  })
})