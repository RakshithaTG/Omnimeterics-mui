import { Box, Button, Typography, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from "@mui/material";
import { useState } from "react";
import LineChartComponent from "./Linechart";
import BarChartComponent from "./Chart";

const ChartSwitcher = () => {
  const [chartType, setChartType] = useState("line");

  // Sample table data (you can replace it with your actual API data)
  const tableData = [
    { id: "01", company: "Infosys", amount: "2,00,000", mandates: 210 },
    { id: "02", company: "HLC", amount: "2,00,000", mandates: 101 },
    { id: "03", company: "Infosys", amount: "2,00,000", mandates: 210 },
    { id: "04", company: "HLC", amount: "2,00,000", mandates: 101 },
    { id: "05", company: "Infosys", amount: "2,00,000", mandates: 210 },
  ];

  return (
    <Box sx={{ width: "95%", margin: "auto", mt: 3 }}>
      {/* Flex container for chart and table */}
      <Box
        sx={{
          display: "flex",
          gap: 3,
          flexWrap: "wrap", 
        }}
      >
        {/* Left Section - Chart */}
        <Box sx={{ flex: 1, minWidth: "600px" }}>
          {/* Header */}
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              mb: 2,
            }}
          >
            <Typography variant="h5" fontWeight={600}>
              Total Amount Generated
            </Typography>

            <Box sx={{ display: "flex", gap: 1 }}>
              <Button
                variant={chartType === "line" ? "contained" : "outlined"}
                onClick={() => setChartType("line")}
              >
                Line Chart
              </Button>
              <Button
                variant={chartType === "bar" ? "contained" : "outlined"}
                onClick={() => setChartType("bar")}
              >
                Bar Chart
              </Button>
            </Box>
          </Box>

          {/* Chart */}
          <Box
            sx={{
              width: "100%",
              height: "350px",
              backgroundColor: "white",
              borderRadius: 2,
              boxShadow: 2,
              p: 2,
            }}
          >
            {chartType === "line" ? <LineChartComponent /> : <BarChartComponent />}
          </Box>
        </Box>

      

          
        </Box>
      </Box>
   
  );
};

export default ChartSwitcher;
