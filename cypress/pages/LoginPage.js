class LoginPage {
    login(username = 'Admin', password = 'admin123') {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

        cy.get('input[name="username"]', { timeout: 10000 }).should('be.visible').type(username);
        cy.get('input[name="password"]').should('be.visible').type(password);

        cy.get('button[type="submit"]').click();

        cy.url({ timeout: 10000 }).should('include', '/dashboard');
        cy.get('h6').should('contain.text', 'Dashboard');
    }
}

export default LoginPage;
