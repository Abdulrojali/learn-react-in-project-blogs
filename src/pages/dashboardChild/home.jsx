import React from "react";
import './home.css'
const posts = [
  {
    id: 1,
    title: "Belajar React dari Nol",
    excerpt: "Panduan lengkap untuk pemula belajar React JS...",
    date: "24 April 2026",
  },
  {
    id: 2,
    title: "Memahami useState dan useEffect",
    excerpt: "Hook adalah fitur penting di React, ini penjelasannya...",
    date: "20 April 2026",
  },
  {
    id: 3,
    title: "Cara Membuat Component Reusable",
    excerpt: "Supaya kode lebih rapi dan scalable, gunakan component...",
    date: "18 April 2026",
  },
];

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <h1>My Blog</h1>
        <p>Berbagi ilmu seputar programming & teknologi</p>
      </section>

      {/* Blog List */}
      <section className="posts">
        {posts.map((post) => (
          <div key={post.id} className="card">
            <h2>{post.title}</h2>
            <p className="date">{post.date}</p>
            <p>{post.excerpt}</p>
            <button>Baca Selengkapnya</button>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;
