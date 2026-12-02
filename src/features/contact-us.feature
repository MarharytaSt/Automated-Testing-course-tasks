Feature: Contact Us page

  As a website visitor
  I want to open the Contact Us page
  So that I can view the contact form

  Scenario: Verify Contact Us page title
    Given I open the Contact Us page
    Then the page title should contain "Contact Us"

  Scenario Outline: Verify contact form fields
    Given I open the Contact Us page
    Then the "<field>" field should be "<condition>"

    Examples:
      | field      | condition |
      | first name | displayed |
      | email      | exist     |