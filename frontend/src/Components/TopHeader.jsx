import { CiHeart } from "react-icons/ci";
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaBell, FaRegPaperPlane } from 'react-icons/fa';
import { Link } from "react-router-dom";


export default function TopHeader() {
  return (
    <header className="instagram-header shadow-sm bg-white border-bottom sticky-top">
      <div className="container-fluid px-3">
        <div className="d-flex align-items-center justify-content-between" style={{height: 56}}>
          {/* Left: Instagram name (colorful text) */}
          <div className="d-flex align-items-center">
            <span className="brand-text fw-bold colorful-text" style={{fontFamily: '"Segoe UI", Roboto, Helvetica, Arial, sans-serif', letterSpacing: 1}}>
              Instagram
            </span>
          </div>

          {/* Right: Search and Message icons */}
          <div className="d-flex align-items-center gap-2">
            <Link to="/notifications" className="btn btn-sm   p-2 d-flex align-items-center justify-content-center" aria-label="Search">
            <CiHeart  size={20}/>
            </Link>
            
            <Link to="/messages" className="btn btn-sm  p-2 d-flex align-items-center justify-content-center" aria-label="Messages">
              <FaRegPaperPlane size={16} />
                </Link>
           
          </div>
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

        .instagram-header .btn:focus { outline: none; box-shadow: 0 0 0 0.2rem rgba(13,110,253,.25); }
      `}</style>
    </header>
  );
}
