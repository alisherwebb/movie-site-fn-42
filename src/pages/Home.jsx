import React, { useState } from "react";
import useGetData from "../hooks/useGetData";
import { Movies, Modal } from "../components";
import { FadeLoader } from "react-spinners";

function Home() {
  const [showModal, setShowModal] = useState(false);
  const { data, loading, error } = useGetData(showModal); 

  if (loading) {
    return (
      <div className="flex mt-50 items-center justify-center">
        <FadeLoader />
      </div>
    );
  }

  if (error) {
    return <p className="text-red-500 text-center mt-5">{error}</p>;
  }

  return (
    <>
      <div className="w-full container flex justify-end mb-7">
        <button
          onClick={() => setShowModal(true)}
          className="bg-primary font-bold text-white rounded-xl py-2 px-4"
          type="button"
        >
          + Kino Yaratish
        </button>
      </div>
      {showModal && <Modal setShowModal={setShowModal} />}
      {data && <Movies data={data} />}
    </>
  );
}

export default Home;
