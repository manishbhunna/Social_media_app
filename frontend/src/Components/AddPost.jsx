import React, { useState } from "react";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaSearch, FaRegPaperPlane, FaPlusSquare } from 'react-icons/fa';

export default function AddPost() {
  const [caption, setCaption] = useState("");
  const [image, setImage] = useState(null);

  const handleImageChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(URL.createObjectURL(e.target.files[0]));
    }
  };

  const handlePost = () => {
    alert(`Post created with caption: ${caption}`);
  };

  return (
    <div className="add-post-page bg-light min-vh-100">

      {/* Add Post Form */}
      <div className="container py-4">
        <div className="card p-3 shadow-sm">
          <h5 className="mb-3 d-flex align-items-center gap-2">
            <FaPlusSquare /> Create New Post
          </h5>
          <div className="mb-3">
            <label className="form-label">Upload Image</label>
            <input type="file" className="form-control" accept="image/*" onChange={handleImageChange} />
            {image && <img src={image} alt="preview" className="img-fluid rounded mt-3" />}
          </div>
          <div className="mb-3">
            <label className="form-label">Caption</label>
            <textarea className="form-control" rows="3" value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Write a caption..."></textarea>
          </div>
          <button className="btn btn-primary w-100" onClick={handlePost}>Share</button>
        </div>
      </div>

      <style jsx>{`
        .instagram-header { backdrop-filter: blur(4px); }

        /* Brand text gradient */
        .colorful-text {
          background: linear-gradient(45deg, #f58529, #dd2a7b, #8134af, #515bd4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        .brand-text { font-size: 20px; }
        @media (max-width: 576px) {
          .brand-text { font-size: 16px; }
          .instagram-header { height: 48px; }
        }
      `}</style>
    </div>
  );
}
