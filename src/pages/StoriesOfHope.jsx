import React, { useEffect, useState } from "react";
import axios from "axios";

function StoriesOfHope() {
  const [stories, setStories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/posts?_limit=3")
      .then((response) => {
        setStories(response.data);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load stories");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading stories...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="card">
      <h2>Stories of Hope</h2>
      {stories.map((story) => (
        <div key={story.id}>
          <h3>{story.title}</h3>
          <p>{story.body}</p>
        </div>
      ))}
    </div>
  );
}

export default StoriesOfHope;
