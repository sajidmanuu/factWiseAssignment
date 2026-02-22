
import { AgGridReact } from "ag-grid-react";
import { useMemo, useRef } from "react";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

export default function EmployeeGrid({ data }) {
  const gridRef = useRef();

  const defaultColDef = useMemo(() => ({
    sortable: true,
    filter: true,
    floatingFilter: true,
    resizable: true
  }), []);

  const columnDefs = [
    { headerName: "ID", field: "id", width: 90 },
    { headerName: "Name", valueGetter: p => p.data.firstName + " " + p.data.lastName },
    { headerName: "Department", field: "department" },
    { headerName: "Position", field: "position" },
    { headerName: "Salary", field: "salary",
      valueFormatter: p => "$" + p.value.toLocaleString()
    },
    { headerName: "Age", field: "age" },
    { headerName: "Location", field: "location" },
    { headerName: "Rating", field: "performanceRating" },
    { headerName: "Projects", field: "projectsCompleted" },
    { headerName: "Status", field: "isActive",
      cellRenderer: p => p.value ? "Active" : "Inactive"
    }
  ];

  return (
    <div className="ag-theme-alpine" style={{ height: 600 }}>
      <AgGridReact
        ref={gridRef}
        rowData={data}
        columnDefs={columnDefs}
        defaultColDef={defaultColDef}
        pagination={true}
        paginationPageSize={10}
      />
    </div>
  );
}
