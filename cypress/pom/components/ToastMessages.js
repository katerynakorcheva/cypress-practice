class ToastMessages {
    get successfullLoginMessage() {
        return cy.contains('You have been successfully logged in');
    }

    get carAddedMessage() {
    return cy.contains('Car added');
}

get expenseAddedMessage() {
    return cy.contains('Fuel expense added');
}
}

export default new ToastMessages();