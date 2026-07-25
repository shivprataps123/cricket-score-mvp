import { View, TouchableOpacity, Text, StyleSheet } from "react-native";

export type MatchStatus = "live" | "upcoming" | "completed";

interface Props {
  selected: MatchStatus;
  onChange: (status: MatchStatus) => void;
}

const tabs: MatchStatus[] = ["live", "upcoming", "completed"];

export default function StatusTabs({ selected, onChange }: Props) {
  return (
    <View style={styles.wrapper}>
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          style={[styles.tab, selected === tab && styles.selectedTab]}
          onPress={() => onChange(tab)}
        >
          <Text style={[styles.text, selected === tab && styles.selectedText]}>
            {tab.toUpperCase()}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    flexDirection: "row",
    margin: 16,
    backgroundColor: "#ECECEC",
    borderRadius: 30,
    padding: 5,
  },

  tab: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 25,
  },

  selectedTab: {
    backgroundColor: "#0D6EFD",
  },

  text: {
    fontWeight: "700",
    color: "#555",
  },

  selectedText: {
    color: "#fff",
  },
});
