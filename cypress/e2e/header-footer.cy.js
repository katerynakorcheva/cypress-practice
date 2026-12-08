/// <reference types="cypress" />

describe('Qauto: header and footer', () => {
  beforeEach(() => {
    cy.visit('https://qauto.forstudy.space', {
      auth: {
        username: 'guest',
        password: 'welcome2qauto',
      },
    })
  })

  describe('Header', () => {
    it('should have 4 buttons', () => {
      cy.get('.header button').should('have.length', 4);
    })

    it('should display Home link', () => {
      cy.get('.header_nav a').should('have.text', 'Home');
    })

    it('should display About button', () => {
      cy.get('[appscrollto="aboutSection"]').should('contain', 'About');
    })

    it('should display Contacts button', () => {
      cy.get('[appscrollto="contactsSection"]').should('contain', 'Contacts');
    })

    it('should display Guest log in button', () => {
      cy.get('.-guest').should('contain', 'Guest log in');
    })

    it('should display visible Sign In button', () => {
      cy.get('.header_signin').should('contain', 'Sign In').and('be.visible');
    })

    it('logo should link to home page', () => {
      cy.get('.header_logo').should('have.attr', 'href', '/');
    })
  })

  describe('Footer', () => {
    it('should display Contacts heading', () => {
      cy.get('h2').should('have.text', 'Contacts');
    })

    it('should have 5 social links', () => {
      cy.get('.socials_link').should('have.length', 5);
    })

    it('Facebook icon should link to Facebook', () => {
      cy.get('.socials_link').eq(0).should('have.attr', 'href').and('include', 'facebook');
    })

    it('Telegram icon should link to Telegram', () => {
      cy.get('.socials_link').eq(1).should('have.attr', 'href').and('include', 't.me');
    })

    it('YouTube icon should link to YouTube', () => {
      cy.get('.socials_link').eq(2).should('have.attr', 'href').and('include', 'youtube');
    })

    it('Instagram icon should link to Instagram', () => {
      cy.get('.socials_link').eq(3).should('have.attr', 'href').and('include', 'instagram');
    })

    it('LinkedIn icon should link to LinkedIn', () => {
      cy.get('.socials_link').eq(4).should('have.attr', 'href').and('include', 'linkedin');
    })

    it('social links should open in new tab', () => {
      cy.get('.socials_link').each(($link) => {
        cy.wrap($link).should('have.attr', 'target', '_blank');
      });
    })

    it('should have link to ithillel.ua', () => {
      cy.get('.contacts_link').eq(0).should('have.attr', 'href').and('include', 'ithillel');
    })

    it('should have support email link', () => {
      cy.get('.contacts_link').eq(1).should('have.text', 'support@ithillel.ua').and('have.attr', 'href').and('include', 'mailto:');
    })

    it('footer logo should link to home page', () => {
      cy.get('.footer_logo').should('have.attr', 'href', '/');
    })
  })
})
