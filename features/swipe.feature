Feature: Swipe gesture on application

  As a user
  I want to swipe in the application
  So that I can verify swipe functionality

  Scenario: Successful swipe
    Given I am on the swipe page
    When I swipe left on the screen
    When I swipe right on the screen
    Then hidden content should be visible