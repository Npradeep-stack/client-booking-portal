// TICKET-101: User Login Validation API
function loginUser(email, password) {
  if (!email || !password) {
    return {
      status: 400,
      success: false,
      message: "Email and password are required",
    };
  }

  if (password.length < 6) {
    return {
      status: 400,
      success: false,
      message: "Password must be at least 6 characters",
    };
  }

  return {
    status: 200,
    success: true,
    message: "User logged in successfully",
  };
}

module.exports = { loginUser };
