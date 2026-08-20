Feature: Login to Application

  As a user
  I want to input form to the application
  

  Scenario: Successful input form
    Given I am on the form page
    When I input text input field "Hello world"
    And I toggle a switch
    And I select "Appium is awesome" from dropdown
    When I click button active
    Then I success Verify all form
   
