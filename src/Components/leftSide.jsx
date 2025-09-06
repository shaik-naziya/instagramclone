import React from "react";
import "./lestSide.css";
import HomeIcon from "@mui/icons-material/Home";
import SearchIcon from "@mui/icons-material/Search";
import ExploreIcon from "@mui/icons-material/Explore";
import VideoLibraryIcon from "@mui/icons-material/VideoLibrary";
import MapsUgcRoundedIcon from "@mui/icons-material/MapsUgcRounded";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AddBoxOutlinedIcon from "@mui/icons-material/AddBoxOutlined";
import ProfileImg from "../assets/ProfileImg.png";
import GestureIcon from "@mui/icons-material/Gesture";
import MenuIcon from '@mui/icons-material/Menu';
import instagramlogo from "../assets/instagramlogo.png";

const LeftSide = () => {
  return (
    <div>
      <div className="leftSidePart">
        <div className="logoPart">
          <img className="LogoImg" src={instagramlogo} alt="logo" />
        </div>
        <div className="navLinkPart">
          <div className="navLink">
            <HomeIcon sx={{ fontSize: "30px", margin: "0 20px 0 0 " }} />
            <div className="navName">Home</div>
          </div>
          <div className="navLink">
            <SearchIcon sx={{ fontSize: "30px", margin: "0 20px 0 0 " }} />
            <div className="navName">Search</div>
          </div>
          <div className="navLink">
            <ExploreIcon sx={{ fontSize: "30px", margin: "0 20px 0 0 " }} />
            <div className="navName">Explore</div>
          </div>
          <div className="navLink">
            <VideoLibraryIcon
              sx={{ fontSize: "30px", margin: "0 20px 0 0 " }}
            />
            <div className="navName">Reels</div>
          </div>
          <div className="navLink">
            <MapsUgcRoundedIcon
              sx={{ fontSize: "30px", margin: "0 20px 0 0 " }}
            />
            <div className="navName">Messages</div>
          </div>
          <div className="navLink">
            <NotificationsIcon
              sx={{ fontSize: "30px", margin: "0 20px 0 0 " }}
            />
            <div className="navName">Notifications</div>
          </div>
          <div className="navLink">
            <AddBoxOutlinedIcon
              sx={{ fontSize: "30px", margin: "0 20px 0 0 " }}
            />
            <div className="navName">Create</div>
          </div>
          <div className="navLink">
            <img className="Profileimg" src={ProfileImg} alt="Profile Image" />
            <div className="navName">Profile</div>
          </div>
          <div className="belowPart">
            <div className="navLink">
            <GestureIcon sx={{ fontSize: "30px", margin: "0 20px 0 0 " }}/>
            <div className="navName">Threads</div>
              </div>
            <div className="navLink">
            <MenuIcon sx={{ fontSize: "30px", margin: "0 20px 0 0 " }} />
            <div className="navName">Home</div>
        
          </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeftSide;
