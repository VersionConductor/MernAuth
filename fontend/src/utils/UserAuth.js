import { useState } from "react";

const useUserAuth = (initialData = {}) => {
    const [auth, setAuth] = useState(initialData);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setAuth((prevState) => ({
            ...prevState,
            [name]: value
        }))
    }

    return { auth, handleChange };

}

export default useUserAuth;