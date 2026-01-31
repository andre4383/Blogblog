import { useState } from "react";
import { Link } from "react-router-dom";

function Home() {
  const [text, setText] = useState("blog.");

  return (
    <div className="homepage-div-navbar">
      <h1
        className="homepage-h1-navbar animate-text"
        onMouseEnter={() => setText("home.")}
        onMouseLeave={() => setText("blog.")}
      >
        {text}
      </h1>
      <div className="homepage-div">
        <Link to="/books" className="a-link">
          books.
        </Link>
      </div>
    </div>
  );
}

export default Home;
