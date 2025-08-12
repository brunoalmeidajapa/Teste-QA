describe('Kanban - criação de listas e tarefa básica', () => {
  beforeEach(() => {
    cy.visit('https://kanban-dusky-five.vercel.app/', { timeout: 10000, failOnStatusCode: false })
    cy.get('h1.board-header-title', { timeout: 10000 }).should('be.visible')
  })

  it('Cria múltiplas listas com uma tarefa em cada', () => {
    const listas = ['Lista 1', 'Lista 2', 'Lista 3']
    const tarefaExemplo = 'Tarefa de exemplo'

    listas.forEach(lista => {
      cy.contains('Adicionar outra lista').should('be.visible').click()
      cy.get('input').last().should('be.visible').type(lista)
      cy.contains('button.btn', 'Adicionar Lista').should('be.visible').click()
      cy.contains('h1.board-header-title', lista).should('be.visible')

      cy.contains('h1.board-header-title', lista)
        .parents('div.sc-iBkjds')
        .within(() => {
          cy.contains('Adicionar Tarefa').should('be.visible').click()
          cy.get('input').should('be.visible').type(`${tarefaExemplo} na ${lista}{enter}`)
        })

      cy.contains(`${tarefaExemplo} na ${lista}`).should('be.visible')
    })
  })

  it('Cria uma lista com um cartão', () => {
    cy.contains('Adicionar outra lista').should('be.visible').click()
    cy.get('input').last().should('be.visible').type('Lista de teste')
    cy.contains('button.btn', 'Adicionar Lista').should('be.visible').click()
    cy.contains('h1.board-header-title', 'Lista de teste').should('be.visible')

    cy.contains('h1.board-header-title', 'Lista de teste')
      .parents('div.sc-iBkjds')
      .within(() => {
        cy.contains('Adicionar Tarefa').should('be.visible').click()
        cy.get('input').should('be.visible').type('Tarefa de Teste{enter}')
      })

    cy.contains('Tarefa de Teste').should('be.visible')
  })
})
