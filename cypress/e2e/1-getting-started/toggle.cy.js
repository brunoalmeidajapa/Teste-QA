function extrairTranslateX(transform) {
  const match = transform.match(/matrix\((.+)\)/)
  if (!match) throw new Error('Transform matrix inválido')
  const values = match[1].split(',').map(v => parseFloat(v.trim()))
  return values[4]
}

describe('Kanban - toggle switch tema', () => {
  beforeEach(() => {
    cy.visit('https://kanban-dusky-five.vercel.app/', { timeout: 10000, failOnStatusCode: false })
    cy.get('h1.board-header-title', { timeout: 10000 }).should('be.visible')
  })

  it('Ativa e desativa o toggle switch com delay de 7s para voltar', () => {
    cy.get('.react-switch-handle')
      .should('be.visible')
      .then($el => {
        const initialTranslateX = extrairTranslateX($el.css('transform'))

        cy.wrap($el).click()

        cy.get('.react-switch-handle')
          .should('be.visible')
          .should($elAfter => {
            const translateXAfter = extrairTranslateX($elAfter.css('transform'))
            expect(translateXAfter).to.not.equal(initialTranslateX)
          })

        // Espera 7 segundos antes de clicar para voltar ao estado original
        cy.wait(7000)

        cy.get('.react-switch-handle').click()

        cy.get('.react-switch-handle')
          .should('be.visible')
          .should($elFinal => {
            const translateXFinal = extrairTranslateX($elFinal.css('transform'))
            expect(translateXFinal).to.be.closeTo(initialTranslateX, 10)
          })
      })
  })
})
