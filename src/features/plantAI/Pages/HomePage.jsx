import LocationForm from "../Components/LocationForm";
import { usePlant } from "../hooks/usePlant";

const HomePage = () => {
  const { userLocationData, handleLocationSubmit } = usePlant();

  return (
    <div style={{ padding: "1.5rem 0 2rem" }}>
      <div style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        <h1 style={{
          fontSize: "clamp(2rem, 6vw, 3.2rem)", fontWeight: 700,
          background: "linear-gradient(135deg, #2b5e3b, #6b8c5c)",
          WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent",
        }}>
          Garden Guru AI
        </h1>
        <p style={{ color: "#5a7345", maxWidth: "600px", margin: "0.5rem auto 0", fontSize: "1rem" }}>
          Your intelligent companion for thriving plants 🌱
        </p>
      </div>

      <LocationForm onLocationSubmit={handleLocationSubmit} />

      {userLocationData && (
        <div style={{
          background: "linear-gradient(105deg, #eef4e6, #f9fef4)",
          borderRadius: "1.5rem", padding: "1rem 1.5rem", margin: "0 0 1.5rem 0",
          textAlign: "center", border: "1px solid #cde0c0",
        }}>
          <p style={{ fontSize: "0.9rem", color: "#2b5e3b" }}>
            🌍 <strong>Personalized for {userLocationData.location}</strong> — Get seasonal planting calendars & pest alerts based on your climate zone.
          </p>
        </div>
      )}

      <div style={{
        background: "#f2f6ea", borderRadius: "2rem", padding: "1.5rem",
        textAlign: "center", maxWidth: "900px", margin: "1rem auto",
        boxShadow: "var(--shadow-sm)",
      }}>
        <p style={{ fontSize: "1rem", fontWeight: 500, color: "#2b5e3b" }}>✨ AI-powered insights & personalized calendar</p>
        <p style={{ marginTop: "0.5rem", color: "#4e6b3a" }}>
          Discover the perfect plants for your space, get seasonal advice, and watch your garden thrive.
        </p>
      </div>
    </div>
  );
};

export default HomePage;
