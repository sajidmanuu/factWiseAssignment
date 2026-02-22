
import { AppBar, Toolbar, Typography } from "@mui/material";

export default function Header() {
  return (
    <AppBar position="static" sx={{ background: "#1e293b" }}>
      <Toolbar>
        <Typography variant="h6">
          FactWise Employee Dashboard
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
