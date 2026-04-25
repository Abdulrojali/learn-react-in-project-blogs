import React from "react";
import './profile.css'
const Profile = () => {
  const user = {
    name: "Rizal",
    email: "rizal@email.com",
    bio: "Frontend & Backend Developer",
  };

  return (
    <div className="profile">
      <h1>Profile</h1>

      <div className="card">
        <img
          src="https://via.placeholder.com/100"
          alt="profile"
          className="avatar"
        />
        <h2>{user.name}</h2>
        <p>{user.email}</p>
        <p>{user.bio}</p>

        <button>Edit Profile</button>
      </div>
    </div>
  );
};

export default Profile;
