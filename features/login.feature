Feature: Login Functionality

    Scenario: Successful login with valid credentials
        Given the user is on the login page
        When the user enters valid username and password
        And clicks the login button
        Then the user should be redirected to the dashboard

    Scenario: Unsuccessful login with invalid credentials
        Given the user is on the login page
        When the user enters invalid username or password
        And clicks the login button
        Then an error message should be displayed indicating invalid credentials

# Scenario: Password recovery process
#     Given the user is on the login page
#     When the user clicks on "Forgot Password"
#     And enters their registered email address
#     Then a password recovery email should be sent to the user's email address