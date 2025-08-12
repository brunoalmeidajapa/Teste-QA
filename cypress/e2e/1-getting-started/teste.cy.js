function extrairTranslateX(transform) {
  const match = transform.match(/matrix\((.+)\)/)
  if (!match) throw new Error('Transform matrix inválido')
  const values = match[1].split(',').map(v => parseFloat(v.trim()))
  return values[4]
}

describe('Kanban - gerenciamento de listas e tarefas', () => {
  beforeEach(() => {
    cy.visit('https://kanban-dusky-five.vercel.app/', { timeout: 10000, failOnStatusCode: false })
    // Verifica se o título da board está visível, confirmando que carregou a página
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

  it('Ativa e desativa o toggle switch', () => {
    cy.get('.react-switch-handle')
      .should('be.visible')
      .then($el => {
        const initialTranslateX = extrairTranslateX($el.css('transform'))

        cy.wrap($el).click()

        // Cypress automaticamente espera o DOM atualizar aqui
        cy.get('.react-switch-handle')
          .should('be.visible')
          .should($elAfter => {
            const translateXAfter = extrairTranslateX($elAfter.css('transform'))
            expect(translateXAfter).to.not.equal(initialTranslateX)
          })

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
describe('Kanban - Adicionar tags', () => {
  beforeEach(() => {
    cy.visit('https://kanban-dusky-five.vercel.app/', { timeout: 10000, failOnStatusCode: false })
    cy.get('h1.board-header-title', { timeout: 10000 }).should('be.visible')

    // Abre o modal ou card que contém as tags (ajuste o seletor conforme o seu caso)
    cy.get('header#teste\\ ModalTitle').should('be.visible').click()
  })

  it('Adiciona novas tags', () => {
    const tags = ['Urgente', 'Importante', 'Revisar']

    tags.forEach(tag => {
      // Localiza o elemento com <p>Adicionar nova Tag</p>
      cy.get('.custom-input p')
        .contains('Adicionar nova Tag')
        .should('be.visible')
        .click()

      // Digita e confirma
      cy.get('input').should('be.visible').type(`${tag}{enter}`)

      // Verifica se a tag foi adicionada
      cy.contains(tag).should('be.visible')
    })
  })
})
