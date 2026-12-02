Feature: Click Buttons page

  As a website visitor
  I want to open the Click Buttons page
  So that I can view the available buttons

  Scenario: Verify the first button
    Given I open the Click Buttons page
    Then the first button should have id "button1"
