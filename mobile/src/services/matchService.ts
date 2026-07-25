import { api } from "../api/axios";
import { Match } from "../types/match";

export const getMatches = async () => {
  const response = await api.get<Match[]>("/matches");
  return response.data;
};

export const getMatchesByStatus = async (
  status: string
) => {
  const response = await api.get<Match[]>(
    `/matches?status=${status}`
  );

  return response.data;
};

export const getMatchDetails = async (
  id: string
) => {
  const response = await api.get<Match>(
    `/matches/${id}`
  );

  return response.data;
};

export const getCommentary = async (id: string) => {
  const response = await api.get(`/matches/${id}/commentary`);
  return response.data;
};