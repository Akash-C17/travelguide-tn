import { useState, useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/config";
import localTours from "../assets/data/tours";
import localBlogs from "../assets/data/blogs";

const resolveLocalEndpoint = (endpoint) => {
  if (!endpoint) return [];
  const clean = endpoint.replace(/^\/+|\/+$/g, "");

  if (clean === "tours") {
    return localTours;
  }
  if (clean === "tours/featured") {
    return localTours.filter((tour) => tour.featured);
  }
  if (clean.startsWith("tours/")) {
    const id = clean.split("/")[1];
    return localTours.find((tour) => tour._id === id || tour.id === id) || null;
  }
  if (clean.startsWith("review/")) {
    const id = clean.split("/")[1];
    const tour = localTours.find((t) => t._id === id || t.id === id);
    return tour ? tour.reviews : [];
  }
  if (clean === "blogs") {
    return localBlogs;
  }
  if (clean === "blogs/featured") {
    return localBlogs.filter((blog) => blog.featured);
  }
  if (clean.startsWith("blogs/")) {
    const id = clean.split("/")[1];
    return localBlogs.find((blog) => blog._id === id || blog.id === id) || null;
  }
  if (clean.startsWith("comment/")) {
    const id = clean.split("/")[1];
    const blog = localBlogs.find((b) => b._id === id || b.id === id);
    return blog ? blog.comments : [];
  }
  return [];
};

const useFetch = (endpoint, queryParams) => {
  const [data, setData] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      if (!BASE_URL) {
        const fallback = resolveLocalEndpoint(endpoint);
        if (isMounted) {
          setData(fallback);
          setLoading(false);
        }
        return;
      }

      try {
        const response = await axios.get(`${BASE_URL}/${endpoint}`, {
          params: queryParams,
        });
        if (isMounted) {
          setData(response.data.data ?? response.data);
        }
      } catch (err) {
        const fallback = resolveLocalEndpoint(endpoint);
        if (isMounted) {
          if (fallback !== null && (Array.isArray(fallback) ? fallback.length > 0 : true)) {
            setData(fallback);
          } else {
            setError(err.message);
          }
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();
    return () => {
      isMounted = false;
    };
  }, [endpoint, queryParams]);

  return {
    data,
    error,
    loading,
  };
};

export default useFetch;
