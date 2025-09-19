import React from "react";
import { Outlet } from "react-router-dom";
import useGetData from "../hooks/useGetData";
import {Footer, Header} from "../components";

function MainLayout() {
  return (
    <>
      <Header/>
      <main className="grow ">
        <Outlet/>
      </main>
      <Footer/>
    </>
  );
}

export default MainLayout;
