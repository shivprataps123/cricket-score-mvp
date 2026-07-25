import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { Match } from "../../types/match";

interface Props {
  match: Match;
  onPress: () => void;
}

const getStatusColor = (status: Match["status"]) => {
  switch (status) {
    case "live":
      return "#E53935";
    case "upcoming":
      return "#FB8C00";
    default:
      return "#43A047";
  }
};

export default function MatchCard({ match, onPress }: Props) {
  return (
    <TouchableOpacity activeOpacity={0.9} style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <View
          style={[
            styles.statusDot,
            {
              backgroundColor: getStatusColor(match.status),
            },
          ]}
        />

        <Text
          style={[
            styles.status,
            {
              color: getStatusColor(match.status),
            },
          ]}
        >
          {match.status.toUpperCase()}
        </Text>
      </View>

      <View style={styles.teamRow}>
        <Text style={styles.team}>
          {match.teamA.flag} {match.teamA.shortName}
        </Text>

        <Text style={styles.score}>{match.teamA.score ?? "-"}</Text>
      </View>

      <View style={styles.teamRow}>
        <Text style={styles.team}>
          {match.teamB.flag} {match.teamB.shortName}
        </Text>

        <Text style={styles.score}>{match.teamB.score ?? "-"}</Text>
      </View>

      <Text style={styles.matchStatus}>{match.matchStatus}</Text>

      <View style={styles.footer}>
        <Text style={styles.venue}>{match.venue}</Text>

        <Text style={styles.date}>{match.date}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 14,
    borderRadius: 14,
    padding: 16,
    elevation: 3,
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },

  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 10,
    marginRight: 8,
  },

  status: {
    fontWeight: "700",
    fontSize: 12,
  },

  teamRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },

  team: {
    fontSize: 18,
    fontWeight: "700",
  },

  score: {
    fontSize: 16,
    fontWeight: "700",
  },

  matchStatus: {
    marginTop: 12,
    color: "#444",
    fontWeight: "600",
  },

  footer: {
    marginTop: 16,
    flexDirection: "row",
    justifyContent: "space-between",
  },

  venue: {
    color: "#777",
    flex: 1,
  },

  date: {
    color: "#999",
  },
});
