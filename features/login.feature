Feature: Login to Application

  As a user
  I want to login to the application
  So that I can access my dashboard

  Scenario: Successful login with valid credentials
    Given I am on the login page
    When I enter valid email "khabibfahrurrizal@gmail.com" and password "Password"
    And I click the login button
    Then I success login
   
