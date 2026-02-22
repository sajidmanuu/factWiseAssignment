
import { Card, CardContent, Typography, Grid } from "@mui/material";

export default function StatsCards({ data }) {
  const total = data.length;
  const active = data.filter(e => e.isActive).length;
  const avgSalary = Math.round(data.reduce((a, b) => a + b.salary, 0) / total);

  return (
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid item xs={4}>
        <Card><CardContent>
          <Typography>Total Employees</Typography>
          <Typography variant="h5">{total}</Typography>
        </CardContent></Card>
      </Grid>
      <Grid item xs={4}>
        <Card><CardContent>
          <Typography>Active Employees</Typography>
          <Typography variant="h5">{active}</Typography>
        </CardContent></Card>
      </Grid>
      <Grid item xs={4}>
        <Card><CardContent>
          <Typography>Average Salary</Typography>
          <Typography variant="h5">${avgSalary}</Typography>
        </CardContent></Card>
      </Grid>
    </Grid>
  );
}
