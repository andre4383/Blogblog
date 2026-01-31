import { useState } from "react";
import { Link } from "react-router-dom";

function Books() {
  const [text, setText] = useState("books.");

  return (
    <div>
      <h1
        className="homepage-h1-navbar animate-text"
        onMouseEnter={() => setText("blog.")}
        onMouseLeave={() => setText("books.")}
      >
        <Link to="/" className="homepage-h1-navbar">
          {text}
        </Link>
      </h1>

      <div className="homepage-div">
        <a
          href="https://www.goodreads.com/user/show/153736422-andre"
          className="a-link"
        >
          Goodreads.
        </a>
      </div>
    </div>
  );
}

export default Books;
