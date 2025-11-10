import React from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
} from "@mui/material";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import AccessTimeIcon from "@mui/icons-material/AccessTime";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";

const MandateTable = () => {
  const mandates = [
    { id: "01", company: "Waves", date: "20 Feb 2024", time: "9:19", status: "Pending" },
    { id: "02", company: "HLC", date: "20 Feb 2024", time: "9:19", status: "Delivered" },
    { id: "03", company: "Adidas", date: "20 Feb 2024", time: "9:19", status: "Canceled" },
    { id: "04", company: "HLC", date: "20 Feb 2024", time: "9:19", status: "Delivered" },
    { id: "05", company: "Infosys", date: "20 Feb 2024", time: "9:19", status: "Pending" },
    { id: "06", company: "HLC", date: "20 Feb 2024", time: "9:19", status: "Canceled" },
  ];

  const getChipProps = (status) => {
    switch (status) {
      case "Delivered":
        return {
          label: "Delivered",
          icon: <CheckCircleIcon sx={{ color: "green" }} />,
          sx: { borderColor: "green", color: "green", fontWeight: 500 },
        };
      case "Canceled":
        return {
          label: "Canceled",
          icon: <CancelIcon sx={{ color: "red" }} />,
          sx: { borderColor: "red", color: "red", fontWeight: 500 },
        };
      case "Pending":
      default:
        return {
          label: "Pending",
          icon: <MoreHorizIcon sx={{ color: "orange" }} />,
          sx: { borderColor: "orange", color: "orange", fontWeight: 500 },
        };
    }
  };

  return (
    <Box sx={{ flex: 1, minWidth: "550px" }}>
      <Typography variant="h6" fontWeight={600} mb={2}>
        Mandate Table
      </Typography>

      <TableContainer
        component={Paper}
        sx={{
          borderRadius: 3,
          boxShadow: 3,
          overflow: "hidden",
        }}
      >
        <Table stickyHeader>
          <TableHead>
            <TableRow>
              <TableCell><b>Sr. No.</b></TableCell>
              <TableCell><b>Company Title</b></TableCell>
              <TableCell><b>Date And Time</b></TableCell>
              <TableCell><b>Status</b></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {mandates.map((row) => {
              const chipProps = getChipProps(row.status);
              return (
                <TableRow key={row.id}>
                  <TableCell>{row.id}</TableCell>
                  <TableCell>{row.company}</TableCell>
                  <TableCell>
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                      <CalendarMonthIcon fontSize="small" />
                      {row.date}
                      <AccessTimeIcon fontSize="small" />
                      {row.time}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      variant="outlined"
                      label={chipProps.label}
                      icon={chipProps.icon}
                      sx={{
                        ...chipProps.sx,
                        backgroundColor: "transparent",
                        "& .MuiChip-icon": {
                          marginLeft: "4px",
                        },
                      }}
                    />
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default MandateTable;
