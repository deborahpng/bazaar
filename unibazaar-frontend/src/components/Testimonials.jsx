import React, { useState, useEffect } from 'react';
import "./Testimonials.css";
const testimonials = [
  {
    name: "Nwani Joy",
    comment: "UniBazaar helped me sell my wig very fast. I love the platform!",
    rating: 5,
    image: "/assets/images/user1.jpg"
  },
  {
    name: "Melody Chukwuka",
    comment: "I bought clean sneakers for a good price. 100% recommended!",
    rating: 5,
    image: "/assets/images/user2.jpg"
  },
  {
    name: "Precious K",
    comment: "Very easy to use and trustworthy sellers.",
    rating: 4,
    image: "/assets/images/user3.jpg"
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % testimonials.length);
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="testimonial-section">
      <h2 className="testi-title">What Students Are Saying💬</h2>

      <div className="testi-card">
        <img src={testimonials[index].image} alt="user" className="testi-img" />

        <h3>{testimonials[index].name}</h3>

        <p className="testi-rating">
          {"⭐".repeat(testimonials[index].rating)}
        </p>

        <p className="testi-comment">
          {testimonials[index].comment}
        </p>
      </div>
    </section>
  );
}