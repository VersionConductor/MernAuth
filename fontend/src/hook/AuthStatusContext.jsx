import React, { createContext, useContext, useState } from "react";

const AuthStatusContext = createContext();

export const AuthStatusContextProvider = ({ children }) => {
    const [authStatus, setAuthStatus] = useState(false);

    const handleAuthStatus = (e) => {
        e.preventDefault();
        
        setAuthStatus(prevAuth => !prevAuth);
    }

    return (
        <AuthStatusContext.Provider value={{ authStatus, handleAuthStatus }}>
            {children}
        </AuthStatusContext.Provider>
    );
}

export const useAuthStatus = () => {
    return useContext(AuthStatusContext);
}
