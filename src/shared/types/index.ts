export type Row = {
  id: number;
  image: string;
  title: string;
  date: string;
  views: number;
};

export type ModalState =
  | { type: "row"; data: Row }
  | { type: "image"; data: string }
  | null;
