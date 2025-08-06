import React from "react";
import "./Gig.scss";
import { Slider } from "infinite-react-carousel/lib";
import { Link, useParams, useNavigate } from "react-router-dom"; 
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"; 
import newRequest from "../utils/newRequest";
import Reviews from "../components/Reviews";

function Gig() {
  const { id } = useParams(); 
  const navigate = useNavigate(); 
  const queryClient = useQueryClient(); 

  console.log("Gig ID from URL params:", id);

  const { isLoading, error, data } = useQuery({
    queryKey: ["gig"],
    queryFn: () =>
      newRequest.get(`/gigs/single/${id}`).then((res) => {
        console.log("Data received for single gig:", res.data);
        return res.data;
      }),
  });

  const userId = data?.userId;

  console.log("Seller userId from gig data:", userId);

  const {
    isLoading: isLoadingUser,
    error: errorUser,
    data: dataUser,
  } = useQuery({
    queryKey: ["user"],
    queryFn: () =>
      newRequest.get(`/users/${userId}`).then((res) => {
        console.log("Data received for seller user:", res.data);
        return res.data;
      }),
    enabled: !!userId,
  });


  const createOrderMutation = useMutation({
    mutationFn: (gigId) => {
      return newRequest.post(`/orders/${gigId}`); 
    },
    onSuccess: () => {
      queryClient.invalidateQueries(["orders"]); 
      navigate("/success"); 
    },
    onError: (err) => {
      console.error("Error creating order directly:", err);
      alert("Failed to place order: " + (err.response?.data?.message || "Unknown error"));
    },
  });

  const handleCreateOrder = () => {
    if (id) {
      createOrderMutation.mutate(id); 
    } else {
      alert("Gig ID is missing. Cannot place order.");
    }
  };

  return (
    <div className="gig">
      {isLoading ? (
        "Loading gig details..."
      ) : error ? (
        `Something went wrong while loading gig: ${error.message || error.response?.data?.message || 'Unknown error'}`
      ) : (
        <div className="container">
          <div className="left">
            <span className="breadcrumbs">FIVERR &gt; {data.cat ? data.cat.toUpperCase() : "CATEGORY"} &gt; {}</span>
            <h1>{data.title}</h1>
            {isLoadingUser ? (
              "Loading seller info..."
            ) : errorUser ? (
              "Error loading seller info!"
            ) : (
              <div className="user">
                <img
                  className="pp"
                  src={dataUser.img || "/img/noavatar.jpg"}
                  alt=""
                />
                <span>{dataUser.username}</span>
                {!isNaN(data.totalStars / data.starNumber) && (
                  <div className="stars">
                    {Array(Math.round(data.totalStars / data.starNumber))
                      .fill()
                      .map((item, i) => (
                        <img src="/img/star.png" alt="" key={i} />
                      ))}
                    <span>{Math.round(data.totalStars / data.starNumber)}</span>
                  </div>
                )}
              </div>
            )}
            <Slider slidesToShow={1} arrowsScroll={1} className="slider">
              {data.images && Array.isArray(data.images) && data.images.length > 0 ? (
                data.images.map((img) => (
                  <img key={img} src={img} alt="" />
                ))
              ) : (
                <img src="/img/noimage.jpg" alt="No Image Available" />
              )}
            </Slider>
            <h2>About This Gig</h2>
            <p>{data.desc}</p>
            {isLoadingUser ? (
              "Loading seller info..."
            ) : errorUser ? (
              "Error loading seller info!"
            ) : (
              <div className="seller">
                <h2>About The Seller</h2>
                <div className="user">
                  <img src={dataUser.img || "/img/noavatar.jpg"} alt="" />
                  <div className="info">
                    <span>{dataUser.username}</span>
                    {!isNaN(data.totalStars / data.starNumber) && (
                      <div className="stars">
                        {Array(Math.round(data.totalStars / data.starNumber))
                          .fill()
                          .map((item, i) => (
                            <img src="/img/star.png" alt="" key={i} />
                          ))}
                        <span>
                          {Math.round(data.totalStars / data.starNumber)}
                        </span>
                      </div>
                    )}
                    <button>Contact Me</button>
                  </div>
                </div>
                <div className="box">
                  <div className="items">
                    <div className="item">
                      <span className="title">From</span>
                      <span className="desc">{dataUser.country}</span>
                    </div>
                    <div className="item">
                      <span className="title">Member since</span>
                      <span className="desc">Aug 2022</span>
                    </div>
                    <div className="item">
                      <span className="title">Avg. response time</span>
                      <span className="desc">4 hours</span>
                    </div>
                    <div className="item">
                      <span className="title">Last delivery</span>
                      <span className="desc">1 day</span>
                    </div>
                    <div className="item">
                      <span className="title">Languages</span>
                      <span className="desc">English</span>
                    </div>
                  </div>
                  <hr />
                  <p>{dataUser.desc}</p>
                </div>
              </div>
            )}
            <Reviews gigId={id} />
          </div>
          <div className="right">
            <div className="price">
              <h2>{data.shortTitle}</h2>
              <h3>${data.price}</h3>
            </div>
            <p>{data.shortDesc}</p>
            <div className="details">
              <div className="item">
                <img src="/img/clock.png" alt="" />
                <span>{data.deliveryTime} Days Delivery</span>
              </div>
              <div className="item">
                <img src="/img/recycle.png" alt="" />
                <span>{data.revisionNumber} Revisions</span>
              </div>
            </div>
            <div className="features">
              {data.features && Array.isArray(data.features) && data.features.length > 0 ? (
                data.features.map((feature) => (
                  <div className="item" key={feature}>
                    <img src="/img/greencheck.png" alt="" />
                    <span>{feature}</span>
                  </div>
                ))
              ) : (
                <span>No features listed.</span>
              )}
            </div>
            <button onClick={handleCreateOrder}>Continue</button> 
          </div>
        </div>
      )}
    </div>
  );
}

export default Gig;