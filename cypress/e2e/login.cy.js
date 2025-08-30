describe('Login Tests - Full Suite', () => {

    const loginUrl = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
    const validUsername = 'Admin';
    const validPassword = 'admin123';

    beforeEach(() => {
        cy.visit(loginUrl);
        cy.get('input[name="username"]', { timeout: 10000 }).should('be.visible');
        cy.get('input[name="password"]', { timeout: 10000 }).should('be.visible');
    });

    it('Login success', () => {
        cy.get('input[name="username"]').type(validUsername);
        cy.get('input[name="password"]').type(validPassword);
        cy.get('button[type="submit"]').click();

        cy.url().should('include', '/dashboard');
        cy.get('h6').should('contain.text', 'Dashboard');
    });

    it('Login failed', () => {
        cy.get('input[name="username"]').type('WrongUser');
        cy.get('input[name="password"]').type('WrongPass');
        cy.get('button[type="submit"]').click();

        cy.get('.oxd-alert-content-text').should('contain.text', 'Invalid credentials');
    });

    it('Login empty username & password', () => {
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-input-group__message').should('contain.text', 'Required');
    });

    it('Login with only username', () => {
        cy.get('input[name="username"]').type(validUsername);
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-input-group__message').should('contain.text', 'Required');
    });

    it('Login with only password', () => {
        cy.get('input[name="password"]').type(validPassword);
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-input-group__message').should('contain.text', 'Required');
    });

    it('Login with correct username, wrong password', () => {
        cy.get('input[name="username"]').type(validUsername);
        cy.get('input[name="password"]').type('WrongPass');
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-alert-content-text').should('contain.text', 'Invalid credentials');
    });

    it('Login with wrong username, correct password', () => {
        cy.get('input[name="username"]').type('WrongUser');
        cy.get('input[name="password"]').type(validPassword);
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-alert-content-text').should('contain.text', 'Invalid credentials');
    });

    it('Login with empty username, correct password', () => {
        cy.get('input[name="password"]').type(validPassword);
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-input-group__message').should('contain.text', 'Required');
    });

    it('Login with correct username, empty password', () => {
        cy.get('input[name="username"]').type(validUsername);
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-input-group__message').should('contain.text', 'Required');
    });

    it('Login with both username & password empty', () => {
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-input-group__message').should('contain.text', 'Required');
    });

});
