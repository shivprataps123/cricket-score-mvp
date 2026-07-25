import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "../screens/Home/HomeScreen";
import MatchDetailsScreen from "../screens/MatchDetails/MatchDetailsScreen";

export type RootStackParamList = {
  Home: undefined;
  MatchDetails: {
    matchId: string;
  };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerTitleAlign: "center",
        }}
      >
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: "Cricket Scores" }}
        />

        <Stack.Screen
          name="MatchDetails"
          component={MatchDetailsScreen}
          options={{ title: "Match Details" }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}