import { useQuery } from "@tanstack/react-query";
import { getMatchDetails } from "../services/matchService";

export const useMatchDetails = (id: string) => {
  return useQuery({
    queryKey: ["match-details", id],
    queryFn: () => getMatchDetails(id),
  });
};