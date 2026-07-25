import { useQuery } from "@tanstack/react-query";
import { getMatchesByStatus } from "../services/matchService";

export const useMatches = (status: string) => {
  return useQuery({
    queryKey: ["matches", status],
    queryFn: () => getMatchesByStatus(status),
  });
};