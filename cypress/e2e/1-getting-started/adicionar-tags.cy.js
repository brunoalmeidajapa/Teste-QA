describe('Kanban - Criar tarefa e adicionar tags', () => {
  it('Cria tarefa e adiciona tags no modal', () => {
    cy.visit('https://kanban-dusky-five.vercel.app/')
    cy.get('h1.board-header-title').should('be.visible')

    // Abre o formulário para nova tarefa
    cy.contains('Adicionar Tarefa').click()

    // Digita no primeiro input visível que não seja checkbox
    cy.get('input:not([type="checkbox"]):visible').first()
      .should('exist')
      .and('be.visible')
      .type('Minha tarefa de teste')

    // Clica no botão Enviar para salvar a tarefa
    cy.get('button.btn[type="submit"]')
      .should('be.visible')
      .click()

    // Confirma que a tarefa apareceu na lista
    cy.contains('Minha tarefa de teste', { timeout: 10000 }).should('be.visible')

    // Clica na tarefa criada para abrir o modal
    cy.contains('Minha tarefa de teste', { timeout: 10000 }).click()

    // Aguarda o modal abrir verificando o texto "Adicionar nova Tag"
    cy.contains('Adicionar nova Tag', { timeout: 10000 }).should('be.visible')

    // Adiciona as tags
    const tags = ['tag1', 'tag2', 'tag3']
    tags.forEach(tag => {
      cy.contains('Adicionar nova Tag').click()
      cy.get('input:not([type="checkbox"]):visible').first().type(`${tag}{enter}`)
      cy.contains(tag).should('be.visible')
    })
  })
})
