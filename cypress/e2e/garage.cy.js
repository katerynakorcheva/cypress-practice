/// <reference types="cypress" />
import HomePage from "../pom/pages/HomePage";
import SignInForm from "../pom/forms/SignInForm";
import GaragePage from "../pom/pages/GaragePage";
import ExpensesPage from "../pom/pages/ExpensesPage";
import ToastMessages from "../pom/components/ToastMessages";

describe('Garage', () => {
    beforeEach(() => {
        HomePage.visit();
        HomePage.clickSignInButton();
        cy.env(['TEST_USER_EMAIL', 'TEST_USER_PASSWORD']).then(({ TEST_USER_EMAIL, TEST_USER_PASSWORD }) => {
    SignInForm.login(TEST_USER_EMAIL, TEST_USER_PASSWORD);
});
    });

    it('1. Add a car', () => {
        GaragePage.addCar('BMW', 'X5', '100')
        cy.contains('BMW X5').should('be.visible');
        ToastMessages.carAddedMessage.should('be.visible');
});

    it('2. Add a fuel expense', () => {
        GaragePage.addCar('BMW', 'X5', '100');
        ToastMessages.carAddedMessage.should('be.visible');
        GaragePage.addFuelExpenseButton.click();
        ExpensesPage.addFuelExpense('200', '37', '555');
        ToastMessages.expenseAddedMessage.should('be.visible');
        cy.contains('td', /^200$/).should('be.visible');
        ExpensesPage.expensesTable.should('contain', '37L').and('contain', '555');
});

    it('3. Cancel adding a fuel expense', () => {
    GaragePage.addCar('BMW', 'X5', '100');
    ToastMessages.carAddedMessage.should('be.visible');
    GaragePage.addFuelExpenseButton.click();
    ExpensesPage.cancelButton.click();
    cy.get('.modal-content').should('not.exist');
});
});