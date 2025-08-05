import React from "react";
import "./Home.scss";
import Slide from "../components/Slide";
import Featured from "../components/Featured";
import TrustedBy from "../components/TrustedBy";
import CatCard from "../components/CatCard";
import ProjectCard from "../components/ProjectCard";
import { cards, projects } from "../../data";
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      <Featured />
      <TrustedBy />
      <Slide slidesToShow={5} arrowsScroll={5}>
          {cards.map((card) => (
            <CatCard key={card.id} item={card} />
          ))}
        </Slide>
    <div className="features"> 
        <div className="container"> 
          <div className="item"> 
            <h1>A whole world of freelance talent at your fingertips</h1> 
            <div className="title"> 
              <img src="./img/check.png" alt="" /> 
              The best for every budget
            </div>
            <p>
              Find high-quality services at every price point. No hourly rates,
              just project-based pricing.
            </p> 
            <div className="title">
              <img src="./img/check.png" alt="" />
              Quality work done quickly
            </div>
            <p>
              Find the right freelancer to begin working on your project within
              minutes.
            </p>
            <div className="title">
              <img src="./img/check.png" alt="" />
              Pay safely, get paid on time
            </div>
            <p>
              With our secure payment system, you only pay when you're 100%
              satisfied with the work.
            </p>
            <div className="title">
              <img src="./img/check.png" alt="" />
              24/7 support
            </div>
            <p>
              Count on our 24/7 support team to help you with any questions or
              issues.
            </p>
          </div>
          <div className="item">
           
            <video src="./img/3254066-hd_1920_1080_25fps.mp4" controls></video>
          </div>
        </div>
      </div>
      <div className="explore"> 
        <div className="container"> 
          <h1>Explore the marketplace</h1> 
          <div className="items"> 
            <div className="item"> 
              <img src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/graphics-design.d32a2f8.svg" alt="" /> 
              <div className="line"></div> 
              <span>Graphics & Design</span>
            </div>
            <div className="item">
              <img src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/online-marketing.74e221b.svg" alt="" />
              <div className="line"></div>
              <span>Digital Marketing</span>
            </div>
            <div className="item">
              <img src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/writing-translation.32ebe2e.svg" alt="" />
              <div className="line"></div>
              <span>Writing & Translation</span>
            </div>
            <div className="item">
              <img src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/video-animation.f0d9d71.svg" alt="" />
              <div className="line"></div>
              <span>Video & Animation</span>
            </div>
            <div className="item">
              <img src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/music-audio.320af20.svg" alt="" />
              <div className="line"></div>
              <span>Music & Audio</span>
            </div>
            <div className="item">
              <img src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/programming.9362366.svg" alt="" />
              <div className="line"></div>
              <span>Programming & Tech</span>
            </div>
            <div className="item">
              <img src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/business.bbdf319.svg" alt="" />
              <div className="line"></div>
              <span>Business</span>
            </div>
            <div className="item">
              <img src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/lifestyle.745b575.svg" alt="" />
              <div className="line"></div>
              <span>Lifestyle</span>
            </div>
            <div className="item">
              <img src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/data.718910f.svg" alt="" />
              <div className="line"></div>
              <span>Data</span>
            </div>
            <div className="item">
              <img src="https://fiverr-res.cloudinary.com/npm-assets/@fiverr/logged_out_homepage_perseus/apps/photography.01cf943.svg" alt="" />
              <div className="line"></div>
              <span>Photography</span>
            </div>
          </div>
        </div>
      </div>
      <div className="features dark">
        <div className="container">
          <div className="item">
            <h1>
              fiverr <i>business</i>
            </h1>
            <h1>
              A business solution designed for <i>teams</i>
            </h1>
            <p>
              Upgrade to a curated experience packed with tools and benefits,
              dedicated to businesses
            </p>
            <div className="title">
              <img src="./img/check.png" alt="" />
              Connect to freelancers with proven business experience
            </div>

            <div className="title">
              <img src="./img/check.png" alt="" />
              Get matched with the perfect talent by a customer success manager
            </div>

            <div className="title">
              <img src="./img/check.png" alt="" />
              Manage teamwork and boost productivity with one powerful workspace
            </div>
            <button>Explore Fiverr Business</button>
          </div>
          <div className="item">
            <img
              src="/img/imgi_1_Press-Page - 1_press_image_1600171796.jpg"
              alt=""
            />
          </div>
        </div>
      </div>
      <Slide slidesToShow={4} arrowsScroll={4}>
          {projects.map((card) => (
            <ProjectCard key={card.id} item={card} />
          ))}
        </Slide>
    </div>
  );
}


export default Home;
