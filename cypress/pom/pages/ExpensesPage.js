class ExpensesPage {
    get mileageField() {
        return cy.get('#addExpenseMileage');
    }

    get litersField() {
        return cy.get('#addExpenseLiters');
    }

    get totalCostField() {
        return cy.get('#addExpenseTotalCost');
    }

    get saveButton() {
        return cy.get('.modal-footer .btn-primary');
    }

    get cancelButton() {
    return cy.get('.modal-footer .btn-secondary');
}

    get expensesTable() {
        return cy.get('.expenses_table-wrapper');
    }

    addFuelExpense(mileage, liters, totalCost) {
        this.mileageField.should('not.have.value', '');
        this.mileageField.clear();
        this.mileageField.type(mileage);
        this.litersField.type(liters);
        this.totalCostField.type(totalCost);
        this.saveButton.click();
    }
}

export default new ExpensesPage();