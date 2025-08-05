import React from "react";
import { Link } from "react-router-dom";
import "./ProjectCard.scss";

function ProjectCard({ item }) { 
  if (!item || !item.img) {
    console.warn("The ProjectCard received incorrect item data or the image is missing.:", item);
    return null; 
  }

  return (
    <Link to="/" className="link">
      <div className="projectCard">
        <img src={item.img} alt={item.cat || "Project Image"} /> 
        <div className="info">
          <img src={item.pp || "/img/noavatar.jpg"} alt={item.username || "User Profile"} /> 
          <div className="texts">
            <h2>{item.cat}</h2>
            <span>{item.username}</span> 
          </div>
        </div>
      </div>
    </Link>
  );
}

export default ProjectCard;