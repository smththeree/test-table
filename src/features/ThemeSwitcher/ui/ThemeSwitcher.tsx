import { useColorMode } from "@/shared";
import Button from "@mui/material/Button";
import "./ThemeSwitcher.css";

export const ThemeSwitcher = () => {
  const { toggleColorMode } = useColorMode();

  return (
    <Button
      variant="contained"
      onClick={toggleColorMode}
      className="theme-switcher"
    >
      Сменить тему
    </Button>
  );
};
