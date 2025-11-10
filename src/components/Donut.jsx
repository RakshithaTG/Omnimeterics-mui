import React from "react";
import { Box, Typography, Paper } from "@mui/material";
import { Doughnut } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const InvoiceChart = () => {
  const data = {
    labels: [
      "Jan - 12 Invoices Generated",
      "Feb - 19 Invoices Generated",
      "Mar - 30 Invoices Generated",
    ],
    datasets: [
      {
        data: [12, 19, 30],
        backgroundColor: ["#1976d2", "#f9a825", "#43a047"],
        hoverOffset: 10,
      },
    ],
  };

  const options = {
    plugins: {
      legend: {
        position: "right",
        labels: {
          boxWidth: 18,
          font: { size: 13 },
        },
      },
    },
    cutout: "70%",
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <Box sx={{ flex: 1, minWidth: "400px" }}>
      <Typography variant="h6" fontWeight={600} mb={2}>
        Invoices Generated
      </Typography>
      <Paper
        sx={{
          p: 3,
          borderRadius: 3,
          boxShadow: 3,
          height: 400,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Box sx={{ width: "100%", height: "100%" }}>
          <Doughnut data={data} options={options} />
        </Box>
      </Paper>
    </Box>
  );
};

export default InvoiceChart;
