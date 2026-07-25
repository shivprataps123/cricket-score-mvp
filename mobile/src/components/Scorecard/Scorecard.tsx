import { View, Text, StyleSheet } from "react-native";
import { Scorecard } from "../../types/match";

interface Props {
  scorecard: Scorecard[];
}

export default function ScorecardView({ scorecard }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Score Summary</Text>

      {scorecard.map((item) => (
        <View style={styles.card}>
          <Text style={styles.team}>{item.battingTeam}</Text>

          <Text style={styles.score}>
            {item.runs}/{item.wickets}
          </Text>

          <Text style={styles.over}>{item.overs} Overs</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginTop: 10,
  },

  heading: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: 12,
  },

  card: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginBottom: 12,
    elevation: 2,
  },

  team: {
    fontWeight: "700",
    fontSize: 18,
  },

  score: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 10,
  },

  over: {
    marginTop: 6,
    color: "#666",
  },
});
