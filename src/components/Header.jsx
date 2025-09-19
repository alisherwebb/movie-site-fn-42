import React from "react";
import { Link } from "react-router-dom";
import {Sitenav} from "../components";

function Header() {
  return (
    <div className="shadow-lg py-8 bg-main mb-8">
      <div className="container flex items-center justify-between">
        <Link className="text-2xl font-bold text-primary" to="/">KinoTv</Link>
        <Sitenav/>
      </div>
    </div>
  );
}

export default Header;
