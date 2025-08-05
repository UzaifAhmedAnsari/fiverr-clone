import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./Success.scss";

const Success = () => {
  const { search } = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const makeRequest = async () => {
      try {
        setTimeout(() => {
          navigate("/orders");
        }, 5000);
        
      } catch (err) {
        console.error("Error in Success page useEffect:", err); 
      }
    };

    makeRequest();
  }, [navigate]); 

  return (
    <div className="success">
      Payment successful. You are being redirected to the orders page. Please do
      not close the page.
    </div>
  );
};

export default Success;