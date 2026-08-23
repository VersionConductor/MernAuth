import { isAuthenticated } from "@/utils/auth";
import useScrollHeight from "@/utils/ScrollReporter";
import React, { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [toggle, setToggle] = useState(false);
  const { elementRef, scrollHeight, toggleMenu } = useScrollHeight();

  return (
    <header>
      <nav className="relative hidden w-full bg-green-600 md:flex justify-between items-center px-6">
        <div className="text-xl font-medium text-white">Header</div>
        <ol className="md:w-fit md:h-auto md:static md:top-0 flex md:flex-row md:gap-2">
          {isAuthenticated() ? (
            <>
              <li className="">
                <Link
                  className="p-2 w-full inline-block hover:bg-gray-50 duration-200"
                  to="/"
                >
                  Home
                </Link>
              </li>
            </>
          ) : (
            <li>
              <Link
                className="p-2 w-full inline-block hover:bg-gray-50 duration-200"
                to="/login"
              >
                Login
              </Link>
            </li>
          )}
          <li>
            <Link
              className="p-2 w-full inline-block hover:bg-gray-50 duration-200"
              to="/signup"
            >
              Signup
            </Link>{" "}
          </li>
        </ol>
      </nav>

      <nav className="relative w-full bg-green-600 flex md:hidden justify-between items-center px-6">
        <div className="text-xl font-medium text-white">Header</div>
        <div
          onClick={toggleMenu}
          className={`relative w-6 h-10 md:hidden flex flex-col justify-center gap-1 [&>span]:w-full [&>span]:h-1 [&>span]:bg-gray-500 duration-300 cursor-pointer ${toggle ? "spin" : ""}`}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
        <ol
          ref={elementRef}
          className="flex flex-col
                    w-full max-h-0 overflow-y-hidden absolute left-0 top-full text-center bg-amber-200 z-10 duration-200"
        >
          {isAuthenticated() ? (
            <>
              <li className="">
                <Link
                  className="p-2 w-full inline-block hover:bg-gray-50 duration-200"
                  to="/"
                >
                  Home
                </Link>
              </li>
            </>
          ) : (
            <li>
              <Link
                className="p-2 w-full inline-block hover:bg-gray-50 duration-200"
                to="/login"
              >
                Login
              </Link>
            </li>
          )}
          <li>
            <Link
              className="p-2 w-full inline-block hover:bg-gray-50 duration-200"
              to="/signup"
            >
              Signup
            </Link>{" "}
          </li>
        </ol>
      </nav>
    </header>
  );
}
