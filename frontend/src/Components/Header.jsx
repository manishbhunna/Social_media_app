import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {  FaPlusSquare, FaUserCircle } from "react-icons/fa";
import { MdHomeFilled } from "react-icons/md";
import { IoSearchOutline } from "react-icons/io5";
import { IoIosAddCircleOutline } from "react-icons/io";
import { Link } from "react-router-dom";
import userImg from "../../public/photos/womenad.png";

const Header = () => {
  return (
    <header className="bg-light shadow-sm py-2 pt-3 fixed-bottom">
      <div className="container d-flex justify-content-center align-items-center gap-5">
        {/* Home */}
        <Link to="/" className="text-dark text-decoration-none fs-4">
          <MdHomeFilled />
        </Link>

        {/* Notifications */}
        <Link to="/searchbar" className="text-dark text-decoration-none fs-4 position-relative">
         <IoSearchOutline />
        </Link>

        {/* Add Post */}
        <Link to="/addpost" className="text-dark text-decoration-none fs-4">
         <IoIosAddCircleOutline />
        </Link>

        {/* Profile */}
        <Link to="/userprofile" className="text-dark text-decoration-none fs-4">
          <img
                   src={userImg}
                   alt="user"
                   className="rounded-circle me-2"
                   style={{ width: "20px", height: "20px", objectFit: "cover" }}
                 />
        </Link>
      </div>
    </header>
  );
};

export default Header;
