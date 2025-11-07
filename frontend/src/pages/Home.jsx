import React, { useState, useEffect } from "react";
import Pokeball from "../assets/pokeball.svg";
import axios from "axios";

function Home() {
  const [cards, setCards] = useState([]);
  const [filteredCards, setFilteredCards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetchCards();
  }, []);

  // ✅ Fetch all cards once
  const fetchCards = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/cards");
      setCards(res.data);
      setFilteredCards(res.data);
    } catch (error) {
      console.error("Error fetching cards:", error);
    } finally {
      setLoading(false);
    }
  };

 
  useEffect(() => {
    const results = cards.filter((card) =>
      card.name.toLowerCase().includes(search.toLowerCase())
    );
    setFilteredCards(results);
  }, [search, cards]);

 
  const handleSearch = (e) => {
    e.preventDefault();
   
  };

  // ✅ Add to collection
  const handleAddToCollection = async (card) => {
    const token = localStorage.getItem("token");

    if (!token) {
      alert("⚠️ Please log in first!");
      return;
    }

    try {
      await axios.post(
        "http://localhost:5000/api/collection/add",
        {
          name: card.name,
          image: card.image,
          rarity: card.rarity,
          price: card.price,
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      alert(`✅ ${card.name} added to your collection!`);
    } catch (error) {
      console.error("Error adding to collection:", error);
      alert(error.response?.data?.message || "❌ Failed to add card. Please try again.");
    }
  };

  return (
    <div className="container py-0">
      <div className="d-flex flex-column align-items-center text-center mb-5">
        <h1
          className="text-primary fw-bold mb-3 d-flex align-items-center gap-2"
          style={{ fontSize: "2.5rem" }}
        >
          <img src={Pokeball} alt="Poké Ball" width="40" height="40" />
          PokéDex
        </h1>

        <form
          onSubmit={handleSearch}
          className="d-flex justify-content-center w-100"
          style={{ maxWidth: "400px" }}
        >
          <input
            type="text"
            className="form-control me-2 text-center"
            placeholder="Search Pokémon..."
            value={search}
            onChange={(e) => setSearch(e.target.value)} // live update
          />
          <button className="btn btn-primary" type="submit">
            Search
          </button>
        </form>

        {loading && (
          <div className="text-center mt-4">
            <div className="spinner-border text-primary" role="status"></div>
            <p className="mt-2 text-muted">Loading cards...</p>
          </div>
        )}
      </div>
{/* ===== Cards Section ===== */}
{/* ===== Cards Section ===== */}
{!loading && (
  <div className="row justify-content-center g-4 custom-grid">
    {filteredCards.length === 0 ? (
      <p className="text-center text-muted">No cards found.</p>
    ) : (
      filteredCards.map((card) => (
        <div
          className="col-sm-6 col-md-4 col-lg-3 d-flex justify-content-center"
          key={card._id}
        >
          <div
            className="card border-0 shadow-lg text-center position-relative"
            style={{
              borderRadius: "15px",
              overflow: "hidden",
              transition: "transform 0.2s ease, box-shadow 0.3s ease",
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
            {/* ➕ Add Button */}
            <button
              className="btn btn-sm btn-success position-absolute"
              style={{
                top: "10px",
                right: "10px",
                borderRadius: "50%",
                width: "32px",
                height: "32px",
                fontSize: "18px",
                lineHeight: "18px",
                padding: "0",
              }}
              onClick={() => handleAddToCollection(card)}
              title="Add to Collection"
            >
              +
            </button>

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
              <h5 className="text-dark mb-1 text-start">{card.name}</h5>
              <p className="text-muted mb-2 text-start" style={{ fontSize: "0.9rem" }}>
                {card.rarity}
              </p>
              <div
  className="d-flex justify-content-between align-items-center mt-2"
>
  <span className="text-muted fw-semibold">Raw</span>
  <h5 className="text-muted mb-0">${card.price}</h5>
</div>

            </div>
          </div>
        </div>
      ))
    )}
  </div>
)}

    </div>
  );
}

export default Home;
