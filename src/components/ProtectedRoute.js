function ProtectedRoute({ children }) {
  const isLoggedIn = true; // placeholder
  return isLoggedIn ? children : <p>Please login first</p>;
}

export default ProtectedRoute;
