import { useState } from "react";
import {
  View,
  FlatList,
  ActivityIndicator,
  Text,
  RefreshControl,
} from "react-native";
import { NativeStackScreenProps } from "@react-navigation/native-stack";

import StatusTabs, {
  MatchStatus,
} from "../../components/StatusTabs/StatusTabs";
import MatchCard from "../../components/MatchCard/MatchCard";
import { useMatches } from "../../hooks/useMatches";
import { RootStackParamList } from "../../navigation/AppNavigator";

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: Props) {
  const [status, setStatus] = useState<MatchStatus>("live");

  const { data, isLoading, isError, refetch, isRefetching } =
    useMatches(status);

  if (isLoading) return <ActivityIndicator style={{ flex: 1 }} size="large" />;

  if (isError)
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Text>Unable to load matches.</Text>
      </View>
    );

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#F4F6F8",
      }}
    >
      <Text
        style={{
          fontSize: 28,
          fontWeight: "bold",
          marginTop: 18,
          marginLeft: 18,
        }}
      >
        🏏 Cricket Scores
      </Text>

      <StatusTabs selected={status} onChange={setStatus} />

      <FlatList
        data={data}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
        }
        contentContainerStyle={{
          paddingBottom: 30,
        }}
        ListEmptyComponent={() => (
          <Text
            style={{
              textAlign: "center",
              marginTop: 50,
              color: "#888",
            }}
          >
            No Matches Found
          </Text>
        )}
        renderItem={({ item }) => (
          <MatchCard
            match={item}
            onPress={() =>
              navigation.navigate("MatchDetails", {
                matchId: item.id,
              })
            }
          />
        )}
      />
    </View>
  );
}
