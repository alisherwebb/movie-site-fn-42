import axios from "axios";
import React from "react";
import { IoCloseCircleSharp } from "react-icons/io5";

function Modal({ setShowModal }) {
  const handleSubmit = function (e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const obj = Object.fromEntries(formData);
    const postData = async function () {
      const response = await axios.post(
        "https://json-api.uz/api/project/movies/movies",
        obj
      );
      setShowModal(false)
    };
    postData();
    e.target.reset();
  };

  return (
    <div className="w-screen h-screen bg-[#000a] fixed top-0 z-10">
      <div className=" w-full max-w-[600px] px-4 absolute top-1/2 left-1/2 -translate-1/2">
        <div className="flex flex-col gap-4 bg-white p-6 rounded-xl ">
          <button
            onClick={() => setShowModal(false)}
            className="rounded-lg text-[25px] self-end text-red-700"
            type="button "
          >
            <IoCloseCircleSharp />
          </button>
          <form onSubmit={handleSubmit} className="flex flex-col gap-2.5">
            <input
              className="input"
              type="url"
              name="image"
              placeholder="Rasm URL kodi..."
              autoComplete="off"
            />
            <input
              className="input"
              type="text"
              name="title"
              placeholder="Kino nomi"
              autoComplete="off"
            />
            <input
              className="input"
              type="text"
              name="desc"
              placeholder="Kino haqida"
              autoComplete="off"
            />
            <select className="input" name="genre">
              <option value="criminal">Criminal</option>
              <option value="romance">Romance</option>
              <option value="action">Action</option>
              <option value="comedy">Comedy</option>
              <option value="documentary">Documentary</option>
            </select>
            <button
              className="bg-primary font-bold rounded-sm py-2 px-4 text-white "
              type="submit"
            >
              Yaratish
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Modal;
