import React, { useEffect, useState, useRef } from "react";
import axios from "axios";

function Profile() {
  const [user, setUser] = useState(null);
  const [collection, setCollection] = useState([]);
  const [loading, setLoading] = useState(true);
  const fileInputRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const fetchProfileAndCollection = async () => {
      try {
        const profileRes = await axios.get("http://localhost:5000/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUser(profileRes.data);

        const collectionRes = await axios.get("http://localhost:5000/api/collection", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setCollection(collectionRes.data);
      } catch (error) {
        console.error("Error fetching profile or collection:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfileAndCollection();
  }, []);

  // ✅ Handle file upload
  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append("profilePicture", file);

    try {
      const token = localStorage.getItem("token");
      const res = await axios.post("http://localhost:5000/api/auth/upload-profile", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data",
        },
      });

      setUser((prev) => ({ ...prev, profilePicture: res.data.profilePicture }));
    } catch (error) {
      console.error("Error uploading profile picture:", error);
    }
  };

  const handleAddPhotoClick = () => {
    fileInputRef.current.click();
  };

  // ✅ Calculate total asset and total cards
  const totalAsset = collection.reduce((sum, card) => sum + (parseFloat(card.price) || 0), 0);
  const totalCards = collection.length;

  if (!user) {
    return (
      <div className="container text-center mt-5">
        <h3>Please log in to view your profile.</h3>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      {/* ===== USER PROFILE CONTAINER ===== */}
      <div className="card shadow-sm mb-5 p-4 border-0 bg-light">
        <div className="row align-items-center">
          <div className="col-md-3 text-center mb-3 mb-md-0 position-relative">
            <img
              src={
                user.profilePicture ||
                "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
              }
              alt="Profile"
              className="rounded-circle border border-3 border-primary bg-white"
              style={{ width: "150px", height: "150px", objectFit: "cover" }}
            />

            {/* ✅ Plus button overlay */}
            <button
              onClick={handleAddPhotoClick}
              className="btn btn-primary rounded-circle position-absolute"
              style={{
                bottom: "10px",
                right: "35px",
                width: "35px",
                height: "35px",
                fontSize: "20px",
                lineHeight: "20px",
                padding: "0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              +
            </button>

            {/* Hidden file input */}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>

          <div className="col-md-9 text-center text-md-start">
            <h2 className="fw-bold">{user.username}</h2>
            <p className="text-muted">{user.email}</p>
          </div>
        </div>
      </div>

        {/* ===== YOUR ASSET CONTAINER ===== */}
      <div className="card shadow-sm p-4 border-0 bg-light mb-5">
        <h5 className="text-primary mb-4 text-start">Assets</h5>
        <h3 className="fw-semibold text-dark mb-3 text-start">
          Total Asset: ${totalAsset.toFixed(2)}
        </h3>
        <h4 className="text-dark text-start">Total Cards: {totalCards}</h4>
      </div>

      {/* ===== COLLECTION CONTAINER ===== */}
      <div className="card shadow-sm p-4 border-0 bg-light mb-5">
        <h5 className="text-primary mb-4 text-start">Collection</h5>

        {loading ? (
          <div className="text-center">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-2 text-muted">Loading your collection...</p>
          </div>
        ) : collection.length === 0 ? (
          <p className="text-center text-muted">You haven’t added any cards yet.</p>
        ) : (
         <div className="row justify-content-center g-4">
  {collection.map((card) => (
    <div
      className="col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
      key={card._id}
    >
      <div
        className="card border-0 shadow-lg text-center position-relative"
        style={{
          borderRadius: "15px",
          overflow: "hidden",
          transition: "transform 0.2s ease, boxShadow 0.3s ease",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "scale(1.03)";
          e.currentTarget.style.boxShadow = "0 8px 20px rgba(0,0,0,0.2)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "scale(1)";
          e.currentTarget.style.boxShadow = "0 4px 10px rgba(0,0,0,0.1)";
        }}
      >
        {/* 🖼 Card Image */}
        <div
          style={{
            background: "linear-gradient(180deg, #f9f9f9, #e3e3e3)",
            borderTopLeftRadius: "15px",
            borderTopRightRadius: "15px",
            padding: "10px",
          }}
        >
          <img
            src={card.image}
            alt={card.name}
            className="img-fluid"
            style={{
              height: "250px",
              width: "100%",
              objectFit: "contain",
              borderRadius: "12px",
            }}
          />
        </div>

        {/* 🧾 Card Info */}
        <div
          className="p-3 bg-white"
          style={{
            borderTop: "2px solid #f1f1f1",
          }}
        >
          <h5 className="fw-bold text-dark mb-1 text-start">{card.name}</h5>
          <p className="text-muted mb-2 text-start" style={{ fontSize: "0.9rem" }}>
            {card.rarity}
          </p>

          {/* 💵 Raw + Price Row */}
          <div className="d-flex justify-content-between align-items-center mt-2">
            <span className="text-muted fw-semibold">Raw</span>
            <h5 className="text-muted mb-0">${card.price}</h5>
          </div>
        </div>
      </div>
    </div>
  ))}
</div>

        )}
      </div>
    </div>
  );
}

export default Profile;
