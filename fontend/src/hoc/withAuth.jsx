import { isAuthenticated } from "@/utils/auth";
import { Navigate } from "react-router-dom";

function withAuth(WrappedComponent) {
  return function ProtectedComponent(props) {
    if (!isAuthenticated()) {
      return <Navigate to={"/login"} replace />;
    }

    return <WrappedComponent {...props} />;
  };
}

export default withAuth;
