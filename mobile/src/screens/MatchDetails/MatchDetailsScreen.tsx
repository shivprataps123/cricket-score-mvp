import { ScrollView, ActivityIndicator, Text, View } from "react-native";

import { NativeStackScreenProps } from "@react-navigation/native-stack";

import { RootStackParamList } from "../../navigation/AppNavigator";

import { useMatchDetails } from "../../hooks/useMatchDetails";
import { useCommentary } from "../../hooks/useCommentary";

import MatchSummary from "../../components/MatchSummary/MatchSummary";
import ScorecardView from "../../components/Scorecard/Scorecard";
import CommentaryList from "../../components/CommentaryList/CommentaryList";

type Props = NativeStackScreenProps<RootStackParamList, "MatchDetails">;

export default function MatchDetailsScreen({ route }: Props) {
  const { matchId } = route.params;

  const { data: match, isLoading, isError } = useMatchDetails(matchId);

  const { data: commentary } = useCommentary(matchId);

  if (isLoading) return <ActivityIndicator style={{ flex: 1 }} />;

  if (isError || !match)
    return (
      <View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Text>Unable to load match.</Text>
      </View>
    );

  return (
    <ScrollView
      style={{
        backgroundColor: "#F4F6F8",
      }}
    >
      <MatchSummary match={match} />

      <ScorecardView scorecard={match.scorecard} />

      <CommentaryList commentary={commentary ?? []} />
    </ScrollView>
  );
}
