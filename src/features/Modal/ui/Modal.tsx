import type { ModalState } from "@/shared/types";
import { Dialog, DialogTitle, DialogContent } from "@mui/material";

export const Modal = ({
  modal,
  setModal,
}: {
  modal: ModalState;
  setModal: (m: ModalState) => void;
}) => {
  return (
    <Dialog
      open={!!modal}
      onClose={() => setModal(null)}
      fullWidth
      maxWidth="sm"
    >
      <DialogTitle>
        {modal?.type === "row" ? "Row details" : "Image preview"}
      </DialogTitle>

      <DialogContent>
        {modal?.type === "row" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
            <img
              loading="lazy"
              src={modal.data.image}
              style={{
                width: 80,
                height: 80,
                borderRadius: 8,
                objectFit: "cover",
              }}
            />

            <div>
              <b>Title:</b> {modal.data.title}
            </div>
            <div>
              <b>Date:</b> {new Date(modal.data.date).toLocaleString()}
            </div>
            <div>
              <b>Views:</b> {modal.data.views}
            </div>
          </div>
        )}

        {modal?.type === "image" && (
          <img
            src={modal.data}
            loading="lazy"
            style={{
              width: "100%",
              display: "block",
            }}
          />
        )}
      </DialogContent>
    </Dialog>
  );
};
