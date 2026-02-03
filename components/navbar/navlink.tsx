"use client";

import clsx from "clsx";
import Link from "next/link";
import { useState } from "react";
import { IoClose, IoMenu } from "react-icons/io5";

const Navlink = () => {
  const [open, setOpen] = useState(false);

  const handleClose = () => setOpen(false);

  return (
    <>
      {/* TOGGLE BUTTON (MOBILE) */}
      <button
        onClick={() => setOpen(!open)}
        aria-label="Toggle navigation"
        aria-expanded={open}
        className="inline-flex items-center justify-center p-2 text-sm text-gray-500 rounded-md md:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200"
      >
        {open ? <IoClose className="size-8" /> : <IoMenu className="size-8" />}
      </button>

      {/* NAV LINKS */}
      <div
        className={clsx(
          "w-full md:block md:w-auto",
          open ? "block" : "hidden md:block"
        )}
      >
        <ul className="flex flex-col font-semibold text-sm uppercase p-4 mt-4 rounded-sm bg-gray-50 md:flex-row md:items-center md:space-x-10 md:p-0 md:mt-0 md:border-0 md:bg-white">
          <li>
            <Link
              href="/"
              onClick={handleClose}
              className="block py-2 px-3 text-gray-800 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:p-0"
            >
              Home
            </Link>
          </li>

          <li>
            <Link
              href="/about"
              onClick={handleClose}
              className="block py-2 px-3 text-gray-800 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:p-0"
            >
              About
            </Link>
          </li>

          <li>
            <Link
              href="/rooms"
              onClick={handleClose}
              className="block py-2 px-3 text-gray-800 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:p-0"
            >
              Rooms
            </Link>
          </li>

          <li>
            <Link
              href="/contact"
              onClick={handleClose}
              className="block py-2 px-3 text-gray-800 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:p-0"
            >
              Contact
            </Link>
          </li>

          <li>
            <Link
              href="/myreservations"
              onClick={handleClose}
              className="block py-2 px-3 text-gray-800 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:p-0"
            >
              My Reservations
            </Link>
          </li>

          <li>
            <Link
              href="/admin/dashboard"
              onClick={handleClose}
              className="block py-2 px-3 text-gray-800 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:p-0"
            >
              Dashboard
            </Link>
          </li>

          <li>
            <Link
              href="/admin/rooms"
              onClick={handleClose}
              className="block py-2 px-3 text-gray-800 rounded-sm hover:bg-gray-100 md:hover:bg-transparent md:p-0"
            >
              Manage Rooms
            </Link>
          </li>

          {/* CTA BUTTON */}
          <li className="pt-2 md:pt-0">
            <Link
              href="/signin"
              onClick={handleClose}
              className="block py-2.5 px-6 bg-orange-400 text-white rounded-sm hover:bg-orange-500 md:py-2 md:px-4"
            >
              Sign In
            </Link>
          </li>
        </ul>
      </div>
    </>
  );
};

export default Navlink;
