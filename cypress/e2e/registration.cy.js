/// <reference types="cypress" />


describe('Registration Form', () => {
beforeEach(() => {
    cy.visit('https://guest:welcome2qauto@qauto.forstudy.space/');
})

it('1. Registration form opens with title "Registration"', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.contains('Registration').should('be.visible');
})


it('2. Successful registration', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').type('Test12345');
    cy.get('#signupRepeatPassword').type('Test12345');
    cy.contains('.btn-primary', 'Register').click();
    cy.contains('Registration complete').should('be.visible');
    cy.url().should('eq', 'https://qauto.forstudy.space/panel/garage');
})

it('3. Name with invalid symbols (digits, Cyrillic, special chars) - "Name is invalid", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('Катеріна');
    cy.get('#signupName').blur();
    cy.contains('Name is invalid').should('be.visible');
    cy.get('#signupName').should('have.class', 'is-invalid');
})

it('4. Name too short (1 char) - "Name has to be from 2 to 20 characters long", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('K');
    cy.get('#signupName').blur();
    cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
    cy.get('#signupName').should('have.class', 'is-invalid');
})

it('5. Name too long (21 chars) - "Name has to be from 2 to 20 characters long", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('Kiouytrewfgtyhioertew');
    cy.get('#signupName').blur();
    cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
    cy.get('#signupName').should('have.class', 'is-invalid');
})

// BUG: spaces are not trimmed, site shows "Name is invalid"
it('6. Name with spaces around is trimmed - no error', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('  Anna  ');
    cy.get('#signupName').blur();
    cy.contains('Name is invalid').should('not.exist');
    cy.get('#signupName').should('not.have.class', 'is-invalid');
})

it('7. Empty Last name - "Last name is required", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').focus();
    cy.get('#signupLastName').blur();
    cy.contains('Last name required').should('be.visible');
    cy.get('#signupName').should('not.have.class', 'is-invalid');
    cy.get('#signupLastName').should('have.class', 'is-invalid');
})

it('8. Last name with invalid symbols - "Last name is invalid", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Корчева');
    cy.get('#signupLastName').blur();
    cy.contains('Last name is invalid').should('be.visible');
    cy.get('#signupLastName').should('have.class', 'is-invalid');
})

it('9. Last name too short (1 char) - "Last name has to be from 2 to 20 characters long", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('K');
    cy.get('#signupLastName').blur();
    cy.contains('Last name has to be from 2 to 20 characters long').should('be.visible');
    cy.get('#signupLastName').should('have.class', 'is-invalid');
})

it('10. Last name too long (21 chars) - "Last name has to be from 2 to 20 characters long", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Kgfgdeshujkioreryfghy');
    cy.get('#signupLastName').blur();
    cy.contains('Last name has to be from 2 to 20 characters long').should('be.visible');
    cy.get('#signupLastName').should('have.class', 'is-invalid');
})

// BUG: spaces are not trimmed, site shows "Last name is invalid"
it('11. Last name with spaces around is trimmed - no error', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('   Korcheva   ');
    cy.get('#signupLastName').blur();
    cy.contains('Last name is invalid').should('not.exist');
    cy.get('#signupLastName').should('not.have.class', 'is-invalid');
})

it('12. Empty Email - "Email required", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').focus();
    cy.get('#signupEmail').blur();
    cy.contains('Email required').should('be.visible');
    cy.get('#signupEmail').should('have.class', 'is-invalid');
})

it('13. Email without "@" - "Email is incorrect", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}gmail.com`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupEmail').blur();
    cy.contains('Email is incorrect').should('be.visible');
    cy.get('#signupEmail').should('have.class', 'is-invalid');
})

it('14. Email without domain (e.g. "test@") - "Email is incorrect", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupEmail').blur();
    cy.contains('Email is incorrect').should('be.visible');
    cy.get('#signupEmail').should('have.class', 'is-invalid');
})

it('15. Empty Password - "Password required", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').focus();
    cy.get('#signupPassword').blur();
    cy.contains('Password required').should('be.visible');
    cy.get('#signupPassword').should('have.class', 'is-invalid');
})

it('16. Password too short (7 chars) - "Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').type('Test123');
    cy.get('#signupPassword').blur();
    cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('be.visible');
    cy.get('#signupPassword').should('have.class', 'is-invalid');
})

it('17. Password too long (16 chars) - same error, border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').type('Test123456789abc');
    cy.get('#signupPassword').blur();
    cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('be.visible');
    cy.get('#signupPassword').should('have.class', 'is-invalid');
})

it('18. Password without integer - same error, border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').type('Testpassword');
    cy.get('#signupPassword').blur();
    cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('be.visible');
    cy.get('#signupPassword').should('have.class', 'is-invalid');
})

it('19. Password without capital letter - same error, border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').type('test12345');
    cy.get('#signupPassword').blur();
    cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('be.visible');
    cy.get('#signupPassword').should('have.class', 'is-invalid');
})

it('20. Password without small letter - same error, border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').type('TEST12345');
    cy.get('#signupPassword').blur();
    cy.contains('Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter').should('be.visible');
    cy.get('#signupPassword').should('have.class', 'is-invalid');
})

it('21. Empty Re-enter password - "Re-enter password required", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').type('Test12345');
    cy.get('#signupRepeatPassword').focus();
    cy.get('#signupRepeatPassword').blur();
    cy.contains('Re-enter password required').should('be.visible');
    cy.get('#signupRepeatPassword').should('have.class', 'is-invalid');
})

it('22. Re-enter password does not match - "Passwords do not match", border red', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').type('Test12345');
    cy.get('#signupRepeatPassword').type('Test54321');
    cy.get('#signupRepeatPassword').blur();
    cy.contains('Passwords do not match').should('be.visible');
    cy.get('#signupRepeatPassword').should('have.class', 'is-invalid');
})

it('23. Register button is disabled when form is empty', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.contains('.btn-primary', 'Register').should('be.disabled');
})

it('24. Register button is disabled when any field has incorrect data', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`
    cy.get('#signupName').type('K');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').type('Test12345');
    cy.get('#signupRepeatPassword').type('Test12345');
    cy.contains('.btn-primary', 'Register').should('be.disabled');
})

it('25. Register button is enabled when all fields are valid', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type(email);
    cy.get('#signupPassword').type('Test12345');
    cy.get('#signupRepeatPassword').type('Test12345');
    cy.contains('.btn-primary', 'Register').should('be.enabled');
})

it('26. Registration with already registered email - "User already exists"', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('Kateryna');
    cy.get('#signupLastName').type('Korcheva');
    cy.get('#signupEmail').type('katerynakorchevaya@gmail.com');
    cy.get('#signupPassword').type('Test12345');
    cy.get('#signupRepeatPassword').type('Test12345');
    cy.contains('.btn-primary', 'Register').click();
    cy.contains('User already exists').should('be.visible');
    cy.url().should('not.include', '/panel');
})

it('27. Name and Last name with 2 and 20 chars - no error', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupName').type('Ka');
    cy.get('#signupName').blur();
    cy.get('#signupName').should('not.have.class', 'is-invalid');
    cy.get('#signupName').clear();
    cy.get('#signupName').type('Kiouytrewfgtyhioerte');
    cy.get('#signupName').blur();
    cy.get('#signupName').should('not.have.class', 'is-invalid');
    cy.get('#signupLastName').type('Ko');
    cy.get('#signupLastName').blur();
    cy.get('#signupLastName').should('not.have.class', 'is-invalid');
    cy.get('#signupLastName').clear();
    cy.get('#signupLastName').type('Kgfgdeshujkioreryfgh');
    cy.get('#signupLastName').blur();
    cy.get('#signupLastName').should('not.have.class', 'is-invalid');
})

it('28. Password with 8 and 15 chars - no error', () => {
    cy.contains('.btn-primary', 'Sign up').click();
    cy.get('#signupPassword').type('Test1234');
    cy.get('#signupPassword').blur();
    cy.get('#signupPassword').should('not.have.class', 'is-invalid');
    cy.get('#signupPassword').clear();
    cy.get('#signupPassword').type('Test12345678901');
    cy.get('#signupPassword').blur();
    cy.get('#signupPassword').should('not.have.class', 'is-invalid');
})
})
