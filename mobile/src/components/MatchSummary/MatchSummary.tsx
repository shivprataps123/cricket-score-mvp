import { View, Text, StyleSheet } from "react-native";
import { Match } from "../../types/match";

interface Props {
  match: Match;
}

export default function MatchSummary({ match }: Props) {
  return (
    <View style={styles.card}>
      <View style={styles.liveRow}>
        <View style={styles.liveDot} />

        <Text style={styles.liveText}>{match.status.toUpperCase()}</Text>
      </View>

      <View style={styles.teamRow}>
        <Text style={styles.team}>
          {match.teamA.flag} {match.teamA.name}
        </Text>

        <Text style={styles.score}>{match.teamA.score ?? "-"}</Text>
      </View>

      <View style={styles.teamRow}>
        <Text style={styles.team}>
          {match.teamB.flag} {match.teamB.name}
        </Text>

        <Text style={styles.score}>{match.teamB.score ?? "-"}</Text>
      </View>

      <Text style={styles.status}>{match.matchStatus}</Text>

      <View style={styles.footer}>
        <Text>{match.venue}</Text>

        <Text>{match.date}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    margin: 16,
    padding: 18,
    backgroundColor: "#fff",
    borderRadius: 18,
    elevation: 3,
  },

  liveRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 18,
  },

  liveDot: {
    width: 10,
    height: 10,
    borderRadius: 20,
    backgroundColor: "#E53935",
    marginRight: 8,
  },

  liveText: {
    color: "#E53935",
    fontWeight: "700",
    letterSpacing: 1,
  },

  teamRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 15,
  },

  team: {
    fontSize: 19,
    fontWeight: "700",
  },

  score: {
    fontSize: 17,
    fontWeight: "700",
  },

  status: {
    marginTop: 8,
    fontWeight: "600",
    color: "#2E7D32",
    fontSize: 15,
  },

  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },
});
