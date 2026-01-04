import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import { FaSearch } from "react-icons/fa";

// Dummy data (you can replace with API)
const usersData = [
  { id: 1, name: "Aarav Sharma", username: "aarav_s", image: "https://randomuser.me/api/portraits/men/1.jpg" },
  { id: 2, name: "Priya Verma", username: "priya_v", image: "https://randomuser.me/api/portraits/women/2.jpg" },
  { id: 3, name: "Rohit Mehta", username: "rohit_m", image: "https://randomuser.me/api/portraits/men/3.jpg" },
  { id: 4, name: "Simran Kaur", username: "simran_k", image: "https://randomuser.me/api/portraits/women/4.jpg" },
  { id: 5, name: "Ananya Gupta", username: "ananya_g", image: "https://randomuser.me/api/portraits/women/5.jpg" },
];

const Searchbar = () => {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredUsers = usersData.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.username.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container py-3" style={{ maxWidth: "600px" }}>
      {/* Search Input */}
      <div className="input-group mb-4">
        <span className="input-group-text bg-light border-0">
          <FaSearch />
        </span>
        <input
          type="text"
          className="form-control border-0 shadow-sm"
          placeholder="Search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ backgroundColor: "#f6f6f6" }}
        />
      </div>

      {/* User Results */}
      {filteredUsers.length > 0 ? (
        <ul className="list-group border-0">
          {filteredUsers.map((user) => (
            <li
              key={user.id}
              className="list-group-item border-0 d-flex align-items-center mb-2"
              style={{ backgroundColor: "transparent" }}
            >
              <img
                src={user.image}
                alt={user.name}
                className="rounded-circle me-3"
                width="50"
                height="50"
                style={{ objectFit: "cover" }}
              />
              <div>
                <strong>{user.username}</strong>
                <div className="text-muted small">{user.name}</div>
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-muted text-center">No results found</p>
      )}

      {/* Suggested Section */}
      <h6 className="mt-4 mb-3 text-muted">Suggested for you</h6>
      <div className="row g-2">
        {usersData.slice(0, 6).map((user) => (
          <div className="col-4" key={user.id}>
            <img
              src={user.image}
              alt={user.name}
              className="img-fluid rounded"
              style={{ height: "120px", objectFit: "cover", width: "100%" }}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default Searchbar;
