import React from "react";
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { styled } from "@mui/material/styles";

// 🎨 Styled components
const StyledTableCell = styled(TableCell)(({ theme }) => ({
  fontWeight: 500,
  fontSize: 15,
  "&.MuiTableCell-head": {
    backgroundColor: "#f5f5f5",
    color: "#000",
    fontWeight: 600,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  "&:last-child td, &:last-child th": {
    border: 0,
  },
}));

// 🧾 Table data
const rows = [
  { id: 1, company: "Infosys", amount: "2,00,000", mandates: 210 },
  { id: 2, company: "HLC", amount: "2,00,000", mandates: 101 },
  { id: 3, company: "Infosys", amount: "2,00,000", mandates: 210 },
  { id: 4, company: "HLC", amount: "2,00,000", mandates: 101 },
  { id: 5, company: "Infosys", amount: "2,00,000", mandates: 210 },
  { id: 6, company: "HLC", amount: "2,00,000", mandates: 101 },
  { id: 7, company: "HLC", amount: "2,00,000", mandates: 101 },
  { id: 8, company: "HLC", amount: "2,00,000", mandates: 101 },
];

const AmountTable = () => {
  return (
    <Paper
      elevation={2}
      sx={{
        width: "100%",
        p: 2,
        borderRadius: 2,
        overflow: "hidden",
      }}
    >
     
      <Typography
        variant="h6"
        fontWeight={600}
        sx={{ mb: 2, ml: 1, mt: 1 }}
      >
        Total Amount Generated
      </Typography>

      {/* Table container */}
      <TableContainer sx={{ maxHeight: 400, borderRadius: 2 }}>
        <Table stickyHeader aria-label="amount table">
          <TableHead>
            <TableRow>
              <StyledTableCell>Sr. No.</StyledTableCell>
              <StyledTableCell>Company Name</StyledTableCell>
              <StyledTableCell>Amount</StyledTableCell>
              <StyledTableCell>No. Of Mandates</StyledTableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {rows.map((row, index) => (
              <StyledTableRow key={row.id}>
                <StyledTableCell>
                  {String(index + 1).padStart(2, "0")}
                </StyledTableCell>
                <StyledTableCell>{row.company}</StyledTableCell>
                <StyledTableCell>{row.amount}</StyledTableCell>
                <StyledTableCell>{row.mandates}</StyledTableCell>
              </StyledTableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
};

export default AmountTable;
