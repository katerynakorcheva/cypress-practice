/// <reference types="cypress" />
import HomePage from "../pom/pages/HomePage";
import SignInForm from "../pom/forms/SignInForm";
import ToastMessages from "../pom/components/ToastMessages";
import urls from "../fixtures/urls";
import RegistrationForm from "../pom/forms/RegistrationForm";

describe('Sign In Form', () => {
beforeEach(() => {
    HomePage.visit();
    HomePage.clickSignInButton();
})

// 1. Successful sign in
it('1. Successful sign in', () => {
    let randomNumbers = Date.now();
    let email = `katerynakorchevaya+${randomNumbers}@gmail.com`;
    cy.env(['TEST_USER_EMAIL', 'TEST_USER_PASSWORD']).then(({ TEST_USER_EMAIL, TEST_USER_PASSWORD }) => {
        SignInForm.login(TEST_USER_EMAIL,TEST_USER_PASSWORD);
    });
    ToastMessages.successfullLoginMessage.should('be.visible');
    cy.url().should('include', urls.GARAGE_PAGE);
  })
    
    // 2. Sign In with empty email
it('2. Sign In with empty email', () => {
    SignInForm.triggerErrorOnField(SignInForm.emailField);
    SignInForm.emptyEmailError.should('be.visible');
    cy.get('.invalid-feedback').children('p').should('have.text', 'Email required');
});
    // 3. Sign In with empty password
it('3. Sign In with empty password', () => {
    SignInForm.triggerErrorOnField(SignInForm.passwordField);
    SignInForm.emptyPasswordError.should('be.visible');

})
    // 4. Sign In with wrong credentials
it('4. Sign In with wrong credentials', () => {
    cy.env(['TEST_USER_EMAIL']).then(({ TEST_USER_EMAIL }) => {
        SignInForm.login(TEST_USER_EMAIL, 'WrongPassword123');
    });
    SignInForm.wrongCredentialsError.should('be.visible');
    
  })
    // 5. Redirect to Registration Form
it('5. Redirect to Registration Form', () => {
    SignInForm.clickRegistrationLink();
    RegistrationForm.formTitle.should('be.visible');
  })
})

