class GaragePage {
    get addCarButton() {
        return cy.contains('.btn-primary', 'Add car');
    }

    get brandSelect() {
        return cy.get('#addCarBrand');
    }

    get modelSelect() {
        return cy.get('#addCarModel');
    }

    get mileageField() {
        return cy.get('#addCarMileage');
    }

    get saveButton() {
        return cy.get('.modal-footer .btn-primary');
    }

    get addFuelExpenseButton() {
        return cy.get('.car_add-expense').first();
}

    addCar(brand, model, mileage) {
        this.addCarButton.click();
        this.brandSelect.select(brand);
        this.modelSelect.select(model);
        this.mileageField.type(mileage);
        this.saveButton.click();
        
    }
}

export default new GaragePage();