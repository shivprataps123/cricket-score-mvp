import AppNavigator from "@/navigation/AppNavigator";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StatusBar } from "expo-status-bar";
import { SafeAreaView } from "react-native-safe-area-context";

export default function App() {
  const queryClient = new QueryClient();
  return (
    <SafeAreaView
      style={{
        flex: 1,
      }}
    >
      <QueryClientProvider client={queryClient}>
        <AppNavigator />
      </QueryClientProvider>
      <StatusBar style="auto" />
    </SafeAreaView>
  );
}
