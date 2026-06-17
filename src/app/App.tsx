import { DataGridRender } from "@/features/DataGrid";
import { Modal } from "@/features/Modal";
import { ThemeSwitcher } from "@/features/ThemeSwitcher";
import type { ModalState } from "@/shared/types";
import { useState } from "react";

function App() {
  const [modal, setModal] = useState<ModalState>(null);
  return (
    <div className="app">
      <DataGridRender setModal={setModal} />
      <Modal modal={modal} setModal={setModal} />
      <ThemeSwitcher />
    </div>
  );
}

export default App;
