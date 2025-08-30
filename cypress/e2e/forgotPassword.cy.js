import ForgotPasswordPage from '../pages/ForgotPasswordPage';

describe('Forgot Password Tests', () => {
    const forgotPage = new ForgotPasswordPage();

    it('Request reset password', () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode');
        cy.get('input[name="username"]').type('Admin');
        cy.get('button[type="submit"]').click();

        cy.get('.oxd-text--h6')
            .should('contain.text', 'Reset Password link sent');
    });


    it('Forgot password invalid username', () => {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/requestPasswordResetCode');
        cy.get('input[name="username"]').type('wrongUser');
        cy.get('button[type="submit"]').click();
        cy.get('.oxd-text--h6').should('contain.text', 'Reset Password link sent');
    });

});
