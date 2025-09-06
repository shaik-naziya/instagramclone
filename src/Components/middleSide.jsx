import React from "react";
import "./middleSide.css";
import story from "../story.json";
import Post from "./post/post";
const MiddleSide = () => {
  const stories = story.story;

  return (
    <div>
      <div className="middleHome">
        <div className="mobileTopBar">
          <div className="instaLogo">
            <img className="instaLogoMobile" src="{insta}" alt="" />
          </div>
        </div>
        <div className="storyBlock">
          {stories?.map((item, index) => (
            <div className="storyParticular" key={index}>
              <div className="imageDiv">
                <img className="statusImg" src={item.img} alt="story" />
              </div>
              <div className="profileImg">{item.name}</div>
            </div>
          ))}
        </div>
        <div className="postSection">
      
            <Post />
            <Post />
            <Post />
            <Post />
          
        </div>
      </div>
    </div>
  );
};

export default MiddleSide;
