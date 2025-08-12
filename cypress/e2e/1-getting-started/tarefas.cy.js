describe('Kanban - criação de múltiplas tarefas em uma lista', () => {
  beforeEach(() => {
    cy.visit('https://kanban-dusky-five.vercel.app/', { timeout: 10000, failOnStatusCode: false })
    cy.get('h1.board-header-title', { timeout: 10000 }).should('be.visible')
  })

  it('Cria uma lista com múltiplas tarefas', () => {
    cy.contains('Adicionar outra lista').should('be.visible').click()
    cy.get('input').last().should('be.visible').type('Lista de teste')
    cy.contains('button.btn', 'Adicionar Lista').should('be.visible').click()
    cy.contains('h1.board-header-title', 'Lista de teste').should('be.visible')

    const tarefas = ['Tarefa 1', 'Tarefa 2', 'Tarefa 3']

    cy.contains('h1.board-header-title', 'Lista de teste')
      .parents('div.sc-iBkjds')
      .within(() => {
        tarefas.forEach(tarefa => {
          cy.contains('Adicionar Tarefa').should('be.visible').click()
          cy.get('input').should('be.visible').type(`${tarefa}{enter}`)
        })
      })

    tarefas.forEach(tarefa => {
      cy.contains(tarefa).should('be.visible')
    })
  })
})
