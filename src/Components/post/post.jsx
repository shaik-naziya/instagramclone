import React from 'react'
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ChatBubbleOutlineRoundedIcon from '@mui/icons-material/ChatBubbleOutlineRounded';
import SendIcon from '@mui/icons-material/Send';
import BookmarkBorderIcon from '@mui/icons-material/BookmarkBorder';

const Post = () => {
  return (
     <div className="post">
            <div className="postInfo">
              <img
                className="postInfoImg"
                src="https://th.bing.com/th/id/OIP.sM7E3XGivVHuU26BZzceCgHaJL?w=146&h=182&c=7&r=0&o=7&pid=1.7&rm=3"
                alt=""
              />
              <div className="postInfoUser">Tiger Shroff</div>
              <div className="timingInfo">. 36min</div>
            </div>
            <div className="postImage">
              <img
                className="postImg"
                src="https://th.bing.com/th/id/OIP.iHR_tCE7GQQmZm0sqhjlWAHaEK?w=333&h=187&c=7&r=0&o=5&pid=1.7"
                alt=""
              />
            </div>
            <div className="iconBlock">
              <div className="leftIcon">
                {" "}
                <FavoriteBorderIcon sx={{ fontSize: "35px" }} />
                <ChatBubbleOutlineRoundedIcon sx={{ fontSize: "32px" }} />
                <SendIcon sx={{ fontSize: "35px" }} />
              </div>
              <div className="rightIcon">
                <BookmarkBorderIcon sx={{ fontSize: "35px" }} />
              </div>
            </div>
            <div className="likeSection">
              <div className="imgesLikes">
                <img className="likeImg" src="https://th.bing.com/th/id/OIP.iHR_tCE7GQQmZm0sqhjlWAHaEK?w=333&h=187&c=7&r=0&o=5&pid=1.7" alt="" />
                <img className="likeImg2" src="https://th.bing.com/th/id/OIP.iHR_tCE7GQQmZm0sqhjlWAHaEK?w=333&h=187&c=7&r=0&o=5&pid=1.7" alt="" />
              </div>
              <div className="noOfLikes">112,435likes</div>
            </div>
            <div className="postAbout">
              <div className="postAboutName">Tiger Shroff</div>
              <div className="commentInfo">Happy Mother's Day to my angel!</div>
            </div>
            <div className="noOfComments">View all 540 Comments</div>
            <div className="addComment">Add a Comment...</div>
          </div>
  )
}

export default Post
