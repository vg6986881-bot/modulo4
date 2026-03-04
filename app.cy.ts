
describe('App tests', () => {
  it('loads page', () => cy.visit('/'));
  it('click animated box', () => cy.contains('Click me').click());
  it('marker exists', () => cy.contains('📍'));
});
