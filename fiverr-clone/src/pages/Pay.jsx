import React, { useEffect, useState } from "react";
import "./Pay.scss";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import newRequest from "../utils/newRequest";
import { useParams, useNavigate } from "react-router-dom";
import CheckoutForm from "../components/CheckoutForm";


const stripePromise = loadStripe(
  "pk_test_51Pj1q105rYxL6C2q0v7d8e9f0g1h2i3j4k5l6m7n8o9p0q1r2s3t4u5v6w7x8y9z0"
);

const Pay = () => {
  const [clientSecret, setClientSecret] = useState("");
  const { id } = useParams();
  const navigate = useNavigate();

  
  const [useStripePayment, setUseStripePayment] = useState(true); 

  useEffect(() => {
    const makeRequest = async () => {
      if (useStripePayment) {
        try {
          console.log("Attempting to create Stripe payment intent for gig ID:", id); 
          const res = await newRequest.post(
            `/orders/create-payment-intent/${id}`
          );
          setClientSecret(res.data.clientSecret);
          console.log("Stripe client secret received:", res.data.clientSecret); 
        } catch (err) {
          console.error("Error creating Stripe payment intent:", err.response?.data?.message || err.message); 
          
          alert("Stripe payment setup failed. Please check your Stripe API key in backend .env or try dummy payment.");
          setUseStripePayment(false); 
        }
      } else {
        console.log("Skipping Stripe payment intent creation as useStripePayment is false.");
      }
    };
    makeRequest();
  }, [id, useStripePayment]); 
  const appearance = {
    theme: 'stripe',
  };

  const options = {
    clientSecret,
    appearance,
  };


  const handleDummyOrder = async () => {
    try {

      const dummyPaymentIntentId = `dummy_pi_${Date.now()}_${Math.random().toString(36).substring(2, 15)}`;

      await newRequest.put("/orders", { payment_intent: dummyPaymentIntentId });
      
      navigate("/success");
    } catch (err) {
      console.error("Error creating dummy order:", err.response?.data?.message || err.message);
      alert("Failed to create dummy order: " + (err.response?.data?.message || "Unknown error"));
    }
  };

  return (
    <div className="pay">
      {clientSecret && useStripePayment && (
        <Elements options={options} stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      )}
      <button
        onClick={handleDummyOrder}
        style={{
          marginTop: '20px',
          padding: '10px 20px',
          backgroundColor: '#007bff',
          color: 'white',
          border: 'none',
          borderRadius: '5px',
          cursor: 'pointer'
        }}
      >
        Test Payment (Skip)
      </button>
      {/* Optional: Add a button to toggle between Stripe and dummy payment if needed */}
      {/* <button onClick={() => setUseStripePayment(!useStripePayment)}>
        {useStripePayment ? "Switch to Dummy Payment" : "Switch to Stripe Payment"}
      </button> */}
    </div>
  );
};

export default Pay;