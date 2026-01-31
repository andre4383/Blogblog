import { useState } from "react";
import { Link } from "react-router-dom";

function Movies() {
  const [text, setText] = useState("movies.");

  return (
    <div>
      <h1
        className="homepage-h1-navbar animate-text"
        onMouseEnter={() => setText("blog.")}
        onMouseLeave={() => setText("movies.")}
      >
        <Link to="/" className="homepage-h1-navbar">
          {text}
        </Link>
      </h1>

      <div className="homepage-div">
        <a href="https://letterboxd.com/a3232/" className="a-link">
          Letterboxd.
        </a>
      </div>
    </div>
  );
}

export default Movies;
