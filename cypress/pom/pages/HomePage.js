import urls from "../../fixtures/urls";

class HomePage {
    get signInButton () {
        return cy.get('.header_signin');
    }

    visit() {
        cy.visit(urls.HOME_PAGE);
    }

    clickSignInButton() {
        this.signInButton.click();
    }
}

export default new HomePage();