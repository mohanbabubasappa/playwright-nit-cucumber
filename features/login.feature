@login
Feature: Login Functionality

    Background:
        Given the user opens the chrome browser and navigates to the application

    @smoke @valid
    Scenario: Successful login with valid credentials
        Given the user is on the login page
        When the user enters valid username "standard_user" and password "secret_sauce"
        And clicks the login button
        Then the user should be redirected to the dashboard

    @regression @invalid
    Scenario Outline: Unsuccessful login with invalid credentials
        Given the user is on the login page
        When the user enters invalid username "<username>" or password "<password>"
        And clicks the login button
        Then an error message should be displayed indicating invalid credentials

        Examples:
            | username  | password       |
            | john_doe1 | wrongpassword1 |
            | jane_doe2 | wrongpassword2 |

# Scenario: Password recovery process
#     Given the user is on the login page
#     When the user clicks on "Forgot Password"
#     And enters their registered email address
#     Then a password recovery email should be sent to the user's email address