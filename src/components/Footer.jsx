import React from "react";

function Footer() {
  return (
    <footer className="bg-black text-white py-5 mt-10">
      <div className="container mx-auto text-center text-[15px]">
        <p>{new Date().getFullYear()} Copyright. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
