import type { Row } from "@/shared/types";
import { api } from "./axiosInstance";

export const getPhotos = async (): Promise<Row[]> => {
  const { data } = await api.get("/photos?_limit=20");

  return data.map((item: Row) => ({
    id: item.id,
    image: `https://picsum.photos/seed/${item.id}/400/400`,
    title: item.title,
    date: new Date(
      Date.now() - Math.floor(Math.random() * 10000000000),
    ).toISOString(),
    views: Math.floor(Math.random() * 10000),
  }));
};
