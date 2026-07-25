import { useQuery } from "@tanstack/react-query";
import { getCommentary } from "../services/matchService";

export const useCommentary = (id: string) => {
  return useQuery({
    queryKey: ["commentary", id],
    queryFn: () => getCommentary(id),
  });
};