
import Header from "./components/Header";
import StatsCards from "./components/StatsCards";
import EmployeeGrid from "./components/EmployeeGrid";
import { employees } from "./data/employees";
import { Container } from "@mui/material";

function App() {
  return (
    <>
      <Header />
      <Container sx={{ mt: 4 }}>
        <StatsCards data={employees} />
        <EmployeeGrid data={employees} />
      </Container>
    </>
  );
}

export default App;
