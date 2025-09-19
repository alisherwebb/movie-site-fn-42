import React from "react";
import { Link } from "react-router-dom";
import { FadeLoader } from "react-spinners";

function Movies({ data }) {
  return (
    <div className="container">
      <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {data?.map((obj) => (
          <li className="bg-[#d6d6d6] rounded-sm" key={obj.id}>
            <Link
              className="block rounded-md shadow-sm p-5 w-full h-full "
              to="/movie"
            >
              <img
                className="rounded-md w-full h-[300px] object-cover mb-4"
                src={obj.image}
                alt={obj.title}
              />
              <h2 className="font-medium text-lg ">
                <mark>Kino nomi:</mark> {obj.title}
              </h2>
              <h3>
                Janri: <span className="underline"> {obj.genre}</span>
              </h3>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Movies;
