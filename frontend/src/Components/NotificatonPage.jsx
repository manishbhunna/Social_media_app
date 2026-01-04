import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaHeart, FaUserPlus, FaComment, FaRegPaperPlane } from "react-icons/fa";

// Dummy notifications (you can replace with API)
const notificationsData = [
  {
    id: 1,
    type: "like",
    user: "Aarav Sharma",
    username: "aarav_s",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    time: "2h",
  },
  {
    id: 2,
    type: "follow",
    user: "Priya Verma",
    username: "priya_v",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
    time: "5h",
  },
  {
    id: 3,
    type: "comment",
    user: "Rohit Mehta",
    username: "rohit_m",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
    time: "1d",
  },
  {
    id: 4,
    type: "mention",
    user: "Simran Kaur",
    username: "simran_k",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
    time: "2d",
  },
  {
    id: 5,
    type: "like",
    user: "Ananya Gupta",
    username: "ananya_g",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    time: "3d",
  },
  {
    id: 6,
    type: "comment",
    user: "Kabir Singh",
    username: "kabir_s",
    image: "https://randomuser.me/api/portraits/men/6.jpg",
    time: "4d",
  },
  {
    id: 7,
    type: "follow",
    user: "Neha Patel",
    username: "neha_p",
    image: "https://randomuser.me/api/portraits/women/7.jpg",
    time: "5d",
  },
  {
    id: 8,
    type: "mention",
    user: "Aditya Rao",
    username: "aditya_r",
    image: "https://randomuser.me/api/portraits/men/8.jpg",
    time: "6d",
  },
  {
    id: 9,
    type: "like",
    user: "Sanya Kapoor",
    username: "sanya_k",
    image: "https://randomuser.me/api/portraits/women/9.jpg",
    time: "1w",
  },
  {
    id: 10,
    type: "comment",
    user: "Manish Tiwari",
    username: "manish_t",
    image: "https://randomuser.me/api/portraits/men/10.jpg",
    time: "1w",
  },
];

const NotificationPage = () => {
  const renderIcon = (type) => {
    switch (type) {
      case "like":
        return <FaHeart className="text-danger me-2" />;
      case "follow":
        return <FaUserPlus className="text-primary me-2" />;
      case "comment":
        return <FaComment className="text-success me-2" />;
      case "mention":
        return <FaRegPaperPlane className="text-info me-2" />;
      default:
        return null;
    }
  };

  return (
    <div className="container py-3" style={{ maxWidth: "600px" }}>
      <h5 className="mb-4">Notifications</h5>
      <ul className="list-group border-0">
        {notificationsData.map((notification) => (
          <li
            key={notification.id}
            className="list-group-item border-0 d-flex align-items-center mb-2"
            style={{ backgroundColor: "transparent" }}
          >
            <img
              src={notification.image}
              alt={notification.user}
              className="rounded-circle me-3"
              width="50"
              height="50"
              style={{ objectFit: "cover" }}
            />
            <div className="d-flex flex-column">
              <span>
                <strong>{notification.username}</strong> {" "}
                {notification.type === "like" && "liked your post."}
                {notification.type === "follow" && "started following you."}
                {notification.type === "comment" && "commented on your post."}
                {notification.type === "mention" && "mentioned you in a story."}
              </span>
              <small className="text-muted">{notification.time}</small>
            </div>
            <div className="ms-auto">{renderIcon(notification.type)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NotificationPage;