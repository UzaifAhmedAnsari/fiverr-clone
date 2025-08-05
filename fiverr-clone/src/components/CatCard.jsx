import React from "react";
import { Link } from "react-router-dom";
import "./CatCard.scss";


function CatCard({ item }) { 
  if (!item || !item.img) {
    console.warn("The CatCard received incorrect item data or the image is missing.", item);
    return null; 
  }

  return (
    <Link to={`/gigs?cat=${encodeURIComponent(item.title || 'design')}`} className="link">
      <div className="catCard">
        <img src={item.img} alt={item.title || "Category Image"} /> 
        <span className="desc">{item.desc}</span>
        <span className="title">{item.title}</span> 
      </div>
    </Link>
  );
}

export default CatCard;
