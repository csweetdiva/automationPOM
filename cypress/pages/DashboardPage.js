class DashboardPage {
    clickDirectory() {
        cy.get('a[href*="viewDirectory"]').click();
    }

    assertDirectoryPage() {
        cy.url().should('include', '/directory/viewDirectory');
        cy.get('h6').should('contain.text', 'Directory'); // perbaiki di sini
    }

    searchInvalidEmployee(name) {
        cy.get('input[placeholder="Type for hints..."]').type(name);
        cy.get('button[type="submit"]').click();
        cy.contains('No Records Found').should('be.visible');
    }
}

export default DashboardPage;
