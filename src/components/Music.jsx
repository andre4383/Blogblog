import { useState } from "react";
import { Link } from "react-router-dom";

function Movies() {
  const [text, setText] = useState("music.");

  return (
    <div>
      <h1
        className="homepage-h1-navbar animate-text"
        onMouseEnter={() => setText("blog.")}
        onMouseLeave={() => setText("music.")}
      >
        <Link to="/" className="homepage-h1-navbar">
          {text}
        </Link>
      </h1>

      <div className="homepage-div">
        <a href="https://www.last.fm/user/a2382" className="a-link">
          Last.fm.
        </a>
      </div>
    </div>
  );
}

export default Movies;
