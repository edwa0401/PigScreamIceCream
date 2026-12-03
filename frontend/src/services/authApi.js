//! Authentication API calls for the React frontend.
//! this is for the login/signup endpoints
//! All requests to the FastAPI backend should use relative `/api/...` paths:
//!   - production: CloudFront will forward `/api/*` to FastAPI on EC2

/**
 * Register a new customer account.
 *
 * the backend is responsible for validating the data, hashing the password,
 * and inserting the row into `public.customer_info`. Do NOT send
 * `customer_id`, `registration_date`, `password_hash`, or `confirmPassword`.
 *
 * @param {Object} registration
 * @param {string} registration.customer_name - displayed name
 * @param {string} registration.email - unique email, uniquely identifies the account
 * @param {string} registration.password - plain-text password, sent only to the backend for hashing
 * @returns {Promise<Object>} - the backend's response once implemented
 * @throws {Error} - always, until the backend registration endpoint exists
 */

//! SIGNUP ENDPOINT
export async function registerCustomer({ customer_name, email, password }) {
    // TODO (Harshini): Replace this with the real API request once the
    // registration endpoint is implemented
    //
    // use a relative `/api/...` path and send JSON containing:
    // { customer_name, email, password } obtained from the AuthUser.jsx component
    //
    // if the email is already registered, the backend should return
    // HTTP 409 Conflict and handle this response by throwing:
    // new Error('This email is already registered.')
    //
    // AuthUser.jsx should display the error in the existing form notice,
    // without closing the modal or clearing the user's inputs.
    //
    // be sure to document each api endpoint in the docs/psic-api.md file

    throw new Error('Accounts are coming soon! Signing up is not available yet.')
}


 //! LOGIN ENDPOINT
export async function loginCustomer({ email, password }) {
    // TODO (Harshini): Implement successful login and session handling
    // once the backend authentication system is available
    //
    // The application must remember whether a customer is authenticated
    // so logged-in customers can add items to their cart without
    // being prompted to log in again; a customer who isn't logged in should
    // not have permissions to add items to a cart
    //
    // do not simulate successful authentication or store passwords
    // in the frontend
    //
    // use a relative `/api/...` path and send JSON containing:
    // { email, password } obtained from the AuthUser.jsx component
    //
    // the backend should:
    // - look up the customer by email
    // - verify the password against the stored password_hash
    // - return HTTP 401 Unauthorized for invalid credentials
    // - never return the password_hash to the frontend
    //
    // for HTTP 401 error code, throw:
    // new Error('Invalid email or password.')
    //
    // AuthUser.jsx should display errors in the existing form notice
    // without closing the modal or clearing the user's inputs
    //
    // Successful login and session management will be implemented later.
    // Do not simulate authentication or store credentials.
    //
    // be sure to document each api endpoint in the docs/psic-api.md file

    throw new Error('Logging in is not available yet.')