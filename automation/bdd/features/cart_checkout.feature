Feature: Shopping cart and checkout
  As a logged-in customer
  I want to add a product and pay
  So that my order is placed

  Scenario: Add product to cart and complete checkout
    Given I am logged in as a valid user
    And I open the products listing page
    When I add the first available product to the cart
    And I proceed to checkout from the cart page
    And I pay with test card details
    And I place the order
    Then I should see order placed confirmation
