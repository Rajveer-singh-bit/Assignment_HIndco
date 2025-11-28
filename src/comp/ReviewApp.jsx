import React, { useEffect, useState } from "react";
import "./ReviewApp.css";

const STORAGE_KEY = "reviewsData";

const ReviewApp = () => {
  const [username, setUsername] = useState("");
  const [rating, setRating] = useState("");
  const [comment, setComment] = useState("");
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setReviews(JSON.parse(stored));
      }
    } catch (err) {
      console.error("Error reading reviews from localStorage:", err);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reviews));
  }, [reviews]);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!username.trim() || !rating || !comment.trim()) {
      alert("Please fill all fields.");
      return;
    }

    const newReview = {
      id: Date.now(),
      username: username.trim(),
      rating: Number(rating),
      comment: comment.trim(),
      time: new Date().toLocaleString(),
    };

    setReviews((prev) => [newReview, ...prev]);

    setUsername("");
    setRating("");
    setComment("");
  };

  return (
    <div className="page">
      <h1 className="title">Review System</h1>

      <div className="container">
        {/* LEFT FORM */}
        <div className="formCard">
          <h2 className="subtitle">Leave a Review</h2>

          <form onSubmit={handleSubmit}>
            <label className="label">Username</label>
            <input
              id="username"
              type="text"
              className="input"
              placeholder="Enter your name"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />

            <label className="label">Rating</label>
            <select
              id="rating"
              className="input"
              value={rating}
              onChange={(e) => setRating(e.target.value)}
            >
              <option value="">Select rating</option>
              <option value="5">⭐ 5 - Excellent</option>
              <option value="4">⭐ 4 - Good</option>
              <option value="3">⭐ 3 - Average</option>
              <option value="2">⭐ 2 - Poor</option>
              <option value="1">⭐ 1 - Very Bad</option>
            </select>

            <label className="label">Comment</label>
            <textarea
              id="comment"
              className="input textarea"
              placeholder="Write your review..."
              value={comment}
              onChange={(e) => setComment(e.target.value)}
            />

            <button type="submit" className="button">
              Submit Review
            </button>
          </form>
        </div>

        {/* RIGHT REVIEWS LIST */}
        <div className="listCard">
          <h2 className="subtitle">Reviews</h2>
          <div className="reviewsContainer">
            {reviews.length === 0 ? (
              <div className="noReviews">No reviews yet. Be the first!</div>
            ) : (
              reviews.map((review) => (
                <div key={review.id} className="reviewItem">
                  <div className="reviewHeader">
                    <span className="reviewUsername">{review.username}</span>
                    <span className="reviewRating">
                      Rating: {review.rating}/5
                    </span>
                  </div>
                  <div className="reviewTime">Submitted: {review.time}</div>
                  <div className="reviewComment">{review.comment}</div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReviewApp;
