import { getPhotos } from "@/shared/api";
import type { Row } from "@/shared/types";
import useMediaQuery from "@mui/material/useMediaQuery";
import type {
  GridColDef,
  GridFilterModel,
  GridSortModel,
} from "@mui/x-data-grid";
import { useEffect, useState } from "react";

const STORAGE_KEY = "datagrid-state";

export const useDataGridState = () => {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const isMobile = useMediaQuery("(max-width:600px)");
  const saved = (() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    } catch {
      return {};
    }
  })();

  const [filterModel, setFilterModel] = useState<GridFilterModel>(
    saved.filterModel || { items: [] },
  );

  const [sortModel, setSortModel] = useState<GridSortModel>(
    saved.sortModel || [],
  );

  useEffect(() => {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ filterModel, sortModel }),
    );
  }, [filterModel, sortModel]);

  useEffect(() => {
    const load = async () => {
      try {
        const data = await getPhotos();
        setRows(data);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, []);

  const columns: GridColDef[] = [
    {
      field: "image",
      headerName: "Image",
      align: "center",
      headerAlign: "center",
      width: isMobile ? 100 : 200,
      sortable: true,

      renderCell: (params) => (
        <div
          style={{
            width: "100%",
            height: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
          }}
        >
          <img
            src={params.value}
            loading="lazy"
            alt="img"
            style={{
              width: 60,
              height: 60,
              borderRadius: 8,
              objectFit: "cover",
            }}
          />
        </div>
      ),
    },
    {
      field: "title",
      headerName: "Description",
      width: isMobile ? 100 : 200,
      flex: 1,
      sortable: true,
      renderCell: (params) => (
        <p
          style={{
            fontSize: 14,
            fontWeight: 600,
            color: "#60a5fa",
            fontFamily: "Inter, sans-serif",
          }}
        >
          {params.value}
        </p>
      ),
    },
    {
      field: "date",
      headerName: "Date",
      width: isMobile ? 100 : 130,
      flex: isMobile ? 1 : 0,
      sortable: true,

      valueFormatter: (value) => new Date(value).toLocaleDateString("ru-RU"),
      renderCell: (params) => (
        <span
          style={{
            fontSize: 13,
            color: "#94a3b8",
            fontStyle: "italic",
          }}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "views",
      headerName: "Views",
      sortable: true,
      flex: isMobile ? 1 : 0,
      width: isMobile ? 100 : 130,
      type: "number",
      renderCell: (params) => (
        <span
          style={{
            fontSize: 13,
            fontWeight: 700,
            color: "#22c55e",
          }}
        >
          {params.value}
        </span>
      ),
    },
  ];

  return {
    rows,
    loading,
    columns,
    filterModel,
    setFilterModel,
    sortModel,
    setSortModel,
  };
};
