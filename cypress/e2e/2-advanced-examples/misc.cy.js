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
})