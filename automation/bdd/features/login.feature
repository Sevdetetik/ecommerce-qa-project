Feature: User login
  As a registered customer
  I want to sign in
  So that I can access my account on Automation Exercise

  Scenario: Successful login with valid credentials
    Given I open the Automation Exercise login page
    When I sign in with valid test credentials
    Then I should see successful login
