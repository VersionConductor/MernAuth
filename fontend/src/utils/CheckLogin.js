import { useEffect, useState } from "react";


export const useCheckLogin = () => {
      const [isLogdin, setIsLogdin] = useState(false);

      useEffect(() => {
        const token = localStorage.getItem("token")
        if (token) {
            setIsLogdin(true)
        }

      }, [])
      

      return {isLogdin, setIsLogdin}
}