import Signup from '@pages/auth/Signup'
import Login from '@pages/auth/Login'
import { useAuthStatus } from '@/hook/AuthStatusContext';
import { useCheckLogin } from '@/utils/CheckLogin';

export default function Home() {
  const {isLogdin, setIsLogdin} = useCheckLogin();
  const {authStatus} = useAuthStatus();
  
  const handleLogout = () => {
    setIsLogdin(false);
    localStorage.removeItem("token");
    window.location.reload()
  }

  return (
    <>
        <section className={`${isLogdin ? "hidden":"block"}`}>
          {
            authStatus ? (
              <Signup />
            ):
            (
              <Login />
            )
          }
        </section>
        <section className={`${isLogdin ? "block":"hidden"} flex w-full h-[96vh] bg-amber-500`}>
          <div>
            <h1>Welcome to Home page</h1>
            <button className="px-4 py-2 text-md font-normal text-white bg-rose-600 m-4 rounded-md" onClick={handleLogout}>logout</button>
          </div>
        </section>
    </>
  )
}
