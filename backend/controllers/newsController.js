import axios from "axios";

export const getPokemonNews = async (req, res) => {
  try {
    const apiKey = "170d2a89235d4abda4428f21e7466913"; // your real key
    const url = `https://newsapi.org/v2/everything?q=pokemon+tcg&sortBy=publishedAt&language=en&apiKey=${apiKey}`;

    const response = await axios.get(url);
    res.json(response.data.articles.slice(0, 10));
  } catch (error) {
    console.error("Error fetching Pokémon news:", error.message);
    res.status(500).json({ error: "Failed to fetch news" });
  }
};
