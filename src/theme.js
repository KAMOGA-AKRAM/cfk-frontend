// src/theme.js
import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#b71c1c",   // deep CFK-style red
      light: "#f05545",
      dark: "#7f0000",
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#1a237e",   // dark blue accent
      light: "#534bae",
      dark: "#000051",
      contrastText: "#ffffff",
    },
    background: {
      default: "#f5f5f5",
      paper: "#ffffff",
    },
  },
});

export default theme;
