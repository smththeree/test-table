import { DataGrid } from "@mui/x-data-grid";
import { useDataGridState } from "../model/use-data-grid-state";
import type { ModalState } from "@/shared/types";

type Props = {
  setModal: (modal: ModalState) => void;
};

export const DataGridRender = ({ setModal }: Props) => {
  const {
    rows,
    columns,
    loading,
    filterModel,
    setFilterModel,
    sortModel,
    setSortModel,
  } = useDataGridState();

  return (
    <div style={{ height: 600, width: "100%" }}>
      <DataGrid
        rows={rows}
        columns={columns}
        disableRowSelectionOnClick
        loading={loading}
        filterModel={filterModel}
        sortModel={sortModel}
        onFilterModelChange={setFilterModel}
        onSortModelChange={(model) => {
          setSortModel([...model]);
        }}
        getRowHeight={() => "auto"}
        pageSizeOptions={[5, 10, 15]}
        onRowClick={(params, event) => {
          const target = event.target as HTMLElement;

          if (target.tagName === "IMG") {
            setModal({ type: "image", data: params.row.image });

            return;
          }

          setModal({ type: "row", data: params.row });
        }}
        initialState={{
          pagination: { paginationModel: { pageSize: 5, page: 0 } },
        }}
        sx={{
          "& .MuiDataGrid-row": {
            minHeight: 100,
            maxHeight: 300,
            cursor: "pointer",
          },
          "& .MuiDataGrid-cell": {
            minHeight: 100,
            maxHeight: 300,
            display: "flex",
            alignItems: "center",
          },
        }}
      />
    </div>
  );
};
