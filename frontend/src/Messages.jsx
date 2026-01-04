import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

// Dummy messages data
const messagesData = [
  {
    id: 1,
    user: "Aarav Sharma",
    username: "aarav_s",
    image: "https://randomuser.me/api/portraits/men/1.jpg",
    lastMessage: "Hey, how are you?",
    time: "2m",
  },
  {
    id: 2,
    user: "Priya Verma",
    username: "priya_v",
    image: "https://randomuser.me/api/portraits/women/2.jpg",
    lastMessage: "Let's catch up tomorrow!",
    time: "10m",
  },
  {
    id: 3,
    user: "Rohit Mehta",
    username: "rohit_m",
    image: "https://randomuser.me/api/portraits/men/3.jpg",
    lastMessage: "Check out this photo I clicked!",
    time: "30m",
  },
  {
    id: 4,
    user: "Simran Kaur",
    username: "simran_k",
    image: "https://randomuser.me/api/portraits/women/4.jpg",
    lastMessage: "Good night!",
    time: "1h",
  },
  {
    id: 5,
    user: "Ananya Gupta",
    username: "ananya_g",
    image: "https://randomuser.me/api/portraits/women/5.jpg",
    lastMessage: "Thanks for the help!",
    time: "3h",
  },
  {
    id: 6,
    user: "Kabir Singh",
    username: "kabir_s",
    image: "https://randomuser.me/api/portraits/men/6.jpg",
    lastMessage: "Let's play tonight?",
    time: "5h",
  },
  {
    id: 7,
    user: "Neha Patel",
    username: "neha_p",
    image: "https://randomuser.me/api/portraits/women/7.jpg",
    lastMessage: "Okay, talk to you later!",
    time: "8h",
  },
  {
    id: 8,
    user: "Aditya Rao",
    username: "aditya_r",
    image: "https://randomuser.me/api/portraits/men/8.jpg",
    lastMessage: "Did you see the update?",
    time: "12h",
  },
  {
    id: 9,
    user: "Sanya Kapoor",
    username: "sanya_k",
    image: "https://randomuser.me/api/portraits/women/9.jpg",
    lastMessage: "I'm on my way!",
    time: "1d",
  },
  {
    id: 10,
    user: "Manish Tiwari",
    username: "manish_t",
    image: "https://randomuser.me/api/portraits/men/10.jpg",
    lastMessage: "Happy Birthday! 🎉",
    time: "2d",
  },
];

const Messages = () => {
  return (
    <div className="container py-3" style={{ maxWidth: "600px" }}>
      <h5 className="mb-4">Messages</h5>
      <ul className="list-group border-0">
        {messagesData.map((chat) => (
          <li
            key={chat.id}
            className="list-group-item border-0 d-flex align-items-center mb-2"
            style={{ backgroundColor: "transparent", cursor: "pointer" }}
          >
            <img
              src={chat.image}
              alt={chat.user}
              className="rounded-circle me-3"
              width="55"
              height="55"
              style={{ objectFit: "cover" }}
            />
            <div className="d-flex flex-column">
              <strong>{chat.username}</strong>
              <span className="text-muted small" style={{ maxWidth: "250px", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {chat.lastMessage}
              </span>
            </div>
            <div className="ms-auto text-muted small">{chat.time}</div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Messages;
