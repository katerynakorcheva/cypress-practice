const config = require("./cypress.config");

config.e2e.baseUrl = 'https://guest:welcome2qauto@qauto2.forstudy.space';
config.e2e.env = {
  TEST_USER_EMAIL: 'katerynakorchevaya+user2@gmail.com',
  TEST_USER_PASSWORD: 'TestUser2##',
};

module.exports = config;