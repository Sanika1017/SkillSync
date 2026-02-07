import { useEffect, useState } from "react";
import API from "../api/api";
import MatchResult from "../components/MatchResult";

export default function FindTeam() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    API.get("/match").then(res => setMatches(res.data));
  }, []);

  return (
    <div>
      <h2>Find Team Members</h2>
      {matches.map((m, i) => <MatchResult key={i} match={m} />)}
    </div>
  );
}
