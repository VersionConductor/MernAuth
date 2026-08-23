import { isAuthenticated } from "@/utils/auth";
import React from "react";
import { Navigate } from "react-router-dom";

export default function withPublic(WrappedComponent) {
  return function LayoutWrapper(props) {
    if (isAuthenticated()) {
      return <Navigate to="/" replace />;
    }
    return <WrappedComponent {...props} />;
  };
}
