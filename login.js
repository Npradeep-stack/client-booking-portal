// Login validation logic - TICKET-101
function validateLogin(email, password) {
  if (!email || !password) {
    return { success: false, message: "Email and password are required" };
  }
  return { success: true, message: "Login successful" };
}

module.exports = { validateLogin };
