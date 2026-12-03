// Authentication API functions used by the React login/signup form.
// Frontend API requests will use relative `/api/...` URLs.
// TODO (Harshini): Agree on how the backend remembers a login (for example,
// an HttpOnly session cookie) and which safe customer fields the API returns.
// The header uses `customer_name` to greet the customer.

/**
 * Prepare the information submitted by the Sign Up form.
 *
 * @param {Object} registration - The signup information collected by AuthUser.jsx.
 * @param {string} registration.customer_name - The name the customer types into Sign Up.
 * @param {string} registration.email - The email they want to use for their account.
 * @param {string} registration.password - Their chosen password; FastAPI must hash it before saving.
 * @returns {Promise<Object>} The backend's registration result once connected.
 * @throws {Error} If registration fails; currently always throws because the API is not connected.
 */

// SIGNUP ENDPOINT
// eslint-disable-next-line no-unused-vars -- params are used once the real request is implemented
export async function registerCustomer({ customer_name, email, password }) {
    // PURPOSE:
    // Send signup information to FastAPI so it can create a customer account.
    //
    // TODO (Harshini):
    // Connect this function to your registration endpoint using a relative `/api/...` URL.
    // Send JSON containing { customer_name, email, password } from AuthUser.jsx.
    // FastAPI should validate the information, hash the password, and save the
    // customer in `public.customer_info`.
    // Do not send customer_id, registration_date, password_hash, or confirmPassword.
    // On success, return the backend's response. AuthUser.jsx will show a
    // success message and switch to the Log In tab.
    //
    // ERRORS:
    // If the email already exists, FastAPI should return HTTP 409 Conflict.
    // Translate that into: new Error('This email is already registered.')
    // For other failures, throw a clear, user-friendly Error.
    // AuthUser.jsx already displays errors without closing the form.
    //
    // DOCS:
    // Document the registration endpoint, request fields, response, and error
    // codes in docs/psic-api.md.

    throw new Error('Accounts are coming soon! Signing up is not available yet.')
}


/**
 * Prepare the credentials submitted by the Log In form.
 *
 * @param {Object} credentials - The two values the customer enters to log in.
 * @param {string} credentials.email - The email address of their existing account.
 * @param {string} credentials.password - The password they typed; send it securely to FastAPI, never save it in React.
 * @returns {Promise<Object>} Verified customer information from FastAPI, without the password or password_hash.
 * @throws {Error} If login fails; currently always throws because the API is not connected.
 */

// LOGIN ENDPOINT
// eslint-disable-next-line no-unused-vars -- params are used once the real request is implemented
export async function loginCustomer({ email, password }) {
    // PURPOSE:
    // Ask FastAPI to check the customer's email and password and log them in.
    //
    // TODO (Harshini):
    // Connect this function to your login endpoint using a relative `/api/...` URL.
    // Send JSON containing { email, password } from AuthUser.jsx.
    // FastAPI should find the customer, compare the password with password_hash,
    // and create a real login session if the details match.
    // Return safe customer information that includes customer_name for the header.
    // Never return password_hash, and do not store passwords in the frontend.
    //
    // ERRORS:
    // For an incorrect email OR password, FastAPI should return HTTP 401 Unauthorized.
    // Translate it into: new Error('Invalid email or password.')
    // Use that same message for both cases so the form doesn't reveal which
    // email addresses have accounts. Throw readable errors for other failures.
    // AuthUser.jsx already displays those errors without closing the form.
    //
    // DOCS:
    // Document the login endpoint, request fields, response, and error codes
    // in docs/psic-api.md.

    throw new Error('Logging in is not available yet.')
}


/**
 * Ask FastAPI whether this browser still has a valid login session.
 *
 * This function takes no parameters: the browser will send its session
 * information using the approach agreed upon with the backend.
 *
 * @returns {Promise<Object|null>} Verified customer details if logged in, or null if logged out.
 */

// SESSION CHECK ENDPOINT
export async function getCurrentCustomer() {
    // PURPOSE:
    // Find out if a customer is already logged in, such as after refreshing the page.
    //
    // TODO (Harshini):
    // Connect this function to your session-check endpoint using a relative `/api/...` URL.
    // FastAPI should check the browser's session and return the same safe customer
    // information as loginCustomer() when the session is valid.
    // Return null if the customer is not logged in or the session has expired.
    //
    // ERRORS:
    // Treat an unauthenticated/expired session (for example, HTTP 401) as null.
    // For network or server failures, throw an Error; App.jsx will keep the
    // visitor logged out instead of guessing that they have an active session.
    //
    // DOCS:
    // Document the session-check endpoint, success response, and error codes
    // in docs/psic-api.md.

    // Placeholder: nobody can be authenticated until the backend exists.
    return null
}


/**
 * Ask FastAPI to end the customer's current login session.
 *
 * This function takes no parameters: the backend identifies the session
 * from the browser's existing authentication information.
 *
 * @returns {Promise<void>} Finishes after FastAPI confirms that logout worked.
 * @throws {Error} If logout fails; currently always throws because the API is not connected.
 */

// LOGOUT ENDPOINT
export async function logoutCustomer() {
    // PURPOSE:
    // Log the customer out so their current login session can no longer be used.
    //
    // TODO (Harshini):
    // Connect this function to your logout endpoint using a relative `/api/...` URL.
    // Have FastAPI end the active session. Only finish successfully after the
    // backend confirms logout; App.jsx will then clear the customer from React.
    //
    // ERRORS:
    // If logout fails, throw a user-friendly Error instead of reporting success.
    // App.jsx currently keeps the customer state and logs the error to the console.
    //
    // DOCS:
    // Document the logout endpoint, expected response, and error codes
    // in docs/psic-api.md.

    throw new Error('Logging out is not available yet.')
}
