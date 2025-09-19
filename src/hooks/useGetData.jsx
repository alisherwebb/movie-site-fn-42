import axios from "axios";
import React, { useEffect, useState } from "react";

const URL = "https://json-api.uz/api/project/movies/movies";

function useGetData(showModal) {
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    setLoading(true);
    try {
      const response = await axios.get(URL);
      if (response.status !== 200) {
        throw new Error("Qandaydir xatolik bor!");
      }

      setData(response.data.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };
  useEffect(() => {
    getData();
  }, [showModal]);
  return { data, error, loading };
}

export default useGetData;
