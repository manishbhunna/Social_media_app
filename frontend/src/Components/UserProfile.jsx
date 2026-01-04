import React from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import userImg from "../../public/photos/womenad.png";

export default function UserProfile() {
  return (
    <div className="profile-page bg-light min-vh-100">
      {/* Profile Section */}
      <div className="container py-4">
        <div className="d-flex align-items-center mb-4">
          <img src={userImg} alt="Profile" className="rounded-circle me-4" style={{width: 70, height: 70, objectFit: 'cover'}} />
          <div>
            <h5 className="mb-1">Suman_verma_7848</h5>
            <div className="d-flex gap-2">
              <span><strong>15</strong> posts</span>
              <span><strong>500</strong> followers</span>
              <span><strong>300</strong> following</span>
            </div>
            <p className="mt-2 mb-0">This is the bio section. ✨</p>
          </div>
        </div>

        {/* Posts Grid */}
        <div className="row g-2">
          {Array.from({ length: 15 }).map((_, i) => (
            <div className="col-4" key={i}>
              <div className="ratio ratio-1x1">
                <img
                  src={`https://picsum.photos/seed/${i}/300`}
                  alt={`Post ${i}`}
                  className="img-fluid w-100 h-100 object-fit-cover"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <style jsx>{`
        /* Brand text gradient */
        .colorful-text {
          background: linear-gradient(45deg, #f58529, #dd2a7b, #8134af, #515bd4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
      `}</style>
    </div>
  );
}
