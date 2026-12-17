const config = require("./cypress.config");

config.e2e.baseUrl = 'https://guest:welcome2qauto@qauto.forstudy.space';
config.e2e.env = {
  TEST_USER_EMAIL: 'katerynakorchevaya+user1@gmail.com',
  TEST_USER_PASSWORD: 'TestUser1##',
};

module.exports = config;