import React, { useEffect, useRef, useState } from "react";
import "./Gigs.scss";
import GigCard from "../components/GigCard";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "react-router-dom";
import newRequest from "../utils/newRequest";

function Gigs() {
  const [sort, setSort] = useState("sales");
  const [open, setOpen] = useState(false);
  const minRef = useRef();
  const maxRef = useRef();
  
  const { search } = useLocation();
  const queryParams = new URLSearchParams(search);

const catParam = queryParams.get("cat");
const searchParam = queryParams.get("search");

const pageHeading = catParam
    ? catParam.replace(/%20/g, " ")
    : searchParam
    ? `Search results for "${searchParam}"`
    : "Gigs";

const breadcrumbCategory = catParam
    ? catParam.replace(/%20/g, " ")
    : searchParam
    ? "Search"
    : "All Gigs";

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["gigs"],
    queryFn: () =>    
      newRequest
        .get(
          `/gigs?${catParam ? `cat=${catParam}&` : "" 
          }${searchParam ? `search=${searchParam}&` : "" 
          }min=${minRef.current.value}&max=${maxRef.current.value}&sort=${sort}`
        )
        .then((res) => {
          return res.data;
        }),
  });

  
  const reSort = (type) => {
    setSort(type); 
    setOpen(false); 
  };

  
  useEffect(() => {
    refetch(); 
  }, [sort, catParam, searchParam]); 


  const apply = () => {
    refetch(); 
  };

  return (
    <div className="gigs">
      <div className="container">
        <span className="breadcrumbs">FIVERR &gt; {breadcrumbCategory.toUpperCase()} &gt; {}</span>
        <h1>{pageHeading}</h1>
        <p>
          Explore the boundaries of art and technology with Liverr's AI artists
        </p>
        <div className="menu">
          <div className="left">
            <span>Budget</span>
            <input ref={minRef} type="number" placeholder="min" />
            <input ref={maxRef} type="number" placeholder="max" />
            <button onClick={apply}>Apply</button>
          </div>
          <div className="right">
            <span className="sortBy">Sort by</span>
            <span className="sortType">
              {sort === "sales" ? "Best Selling" : "Newest"}
            </span>
            <img src="./img/down.png" alt="" onClick={() => setOpen(!open)} />
            {open && (
              <div className="rightMenu">
                {sort === "sales" ? (
                  <span onClick={() => reSort("createdAt")}>Newest</span>
                ) : (
                  <span onClick={() => reSort("sales")}>Best Selling</span>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="cards">
          {isLoading
            ? "Loading..."
            : error
            ? "Something went wrong!"
            : data.length === 0 ? "No gigs found for this category/search."
            : data.map((gig) => <GigCard key={gig._id} item={gig} />)}
        </div>
      </div>
    </div>
  );
}

export default Gigs;