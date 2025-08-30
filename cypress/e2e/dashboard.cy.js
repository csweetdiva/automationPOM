describe('Dashboard - Directory Menu', () => {
    beforeEach(() => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

        cy.get('input[name="username"]').type('Admin');
        cy.get('input[name="password"]').type('admin123');
        cy.get('button[type="submit"]').click();
    });

    it('Access Directory Menu', () => {
        cy.contains('Directory').click();
        cy.url().should('include', '/directory');
        cy.contains('Directory').should('be.visible');
    });
});
