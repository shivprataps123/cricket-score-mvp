import { View, Text, StyleSheet } from "react-native";
import { Commentary } from "../../types/match";

interface Props {
  commentary: Commentary[];
}

export default function CommentaryList({ commentary }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Ball by Ball</Text>

      {commentary.length === 0 ? (
        <Text>No commentary available.</Text>
      ) : (
        commentary.map((item, index) => (
          <View key={index} style={styles.item}>
            <Text style={styles.over}>{item.over}</Text>

            <Text>{item.text}</Text>
          </View>
        ))
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 16,
    padding: 16,
    backgroundColor: "#fff",
    borderRadius: 12,
  },
  heading: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 12,
  },
  item: {
    marginBottom: 14,
  },
  over: {
    fontWeight: "700",
  },
});
