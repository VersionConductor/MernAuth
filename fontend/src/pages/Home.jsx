import withAuth from "@/hoc/withAuth";

function Home() {
  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  return (
    <>
      <section className={`flex w-full h-[96vh] bg-amber-500`}>
        <div>
          <h1>Welcome to Home page</h1>
          <button
            className="px-4 py-2 text-md font-normal text-white bg-rose-600 m-4 rounded-md"
            onClick={handleLogout}
          >
            logout
          </button>
        </div>
      </section>
    </>
  );
}

export default withAuth(Home);
