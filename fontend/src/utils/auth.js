export const isAuthenticated = () => {
  // example logic
  return !!localStorage.getItem("token");
};

export const authLogout = () => {
  localStorage.removeItem("token");
  // Optionally, you can also redirect the user to the login page
  window.location.href = "/login";
};
