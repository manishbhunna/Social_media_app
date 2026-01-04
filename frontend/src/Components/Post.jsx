import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import {
  FaRegComment,
  FaRegPaperPlane,
  FaBookmark,
} from "react-icons/fa";
import { CiHeart } from "react-icons/ci";

const Post = () => {
  return (
    <>
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          className="card border-0 mb-4 mx-2"
          style={{ background: "transparent" }}
        >
          {/* User Info */}
          <div className="d-flex align-items-center px-2 py-2">
            <img
              src={`https://picsum.photos/seed/${i}/300`}
              alt={`Post ${i}`}
              className="rounded-circle me-2"
              style={{
                width: "32px",
                height: "32px",
                objectFit: "cover",
              }}
            />
            <h6 className="mb-0 fw-bold text-truncate">
              Suman_verma_7848
            </h6>
          </div>

          {/* Post Image */}
          <img
            src={`https://picsum.photos/seed/${i}/600`}
            alt={`Post ${i}`}
            className="w-100"
            style={{ objectFit: "cover" }}
          />

          {/* Actions */}
          <div className="px-2 py-2">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <div className="d-flex gap-3">
                <button
                  className="btn p-0 border-0 bg-transparent"
                  aria-label="Like"
                >
                  <CiHeart size={25} />
                </button>
                <button
                  className="btn p-0 border-0 bg-transparent"
                  aria-label="Comment"
                >
                  <FaRegComment size={22} />
                </button>
                <button
                  className="btn p-0 border-0 bg-transparent"
                  aria-label="Share"
                >
                  <FaRegPaperPlane size={22} />
                </button>
              </div>
              <button
                className="btn p-0 border-0 bg-transparent"
                aria-label="Save"
              >
                <FaBookmark size={22} />
              </button>
            </div>

            {/* Likes */}
            <p className="fw-bold mb-1 small">200 likes</p>

            {/* Caption */}
            <p className="mb-1 small">
              <span className="fw-bold">Suman_verma_7848 </span>
              Customize Men Wallet Price 299/-Rs only free shipping all
              india #wallet
            </p>

            {/* Comments */}
            <p className="text-muted small mb-0">
              View all 15 comments
            </p>
          </div>

          {/* Horizontal line */}
          <hr className="my-0" />
        </div>
      ))}
    </>
  );
};

export default Post;

