import * as React from "react";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import DescriptionIcon from "@mui/icons-material/Description";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";

const cards = [
  {
    id: 1,
    title: "Total Amount To Be Paid",
    value: "₹10,00,000",
    iconColor: "#A5D6A7", 

    iconBg: "#E8F5E9",
  },
  {
    id: 2,
    title: "Total Amount To Be Paid This Month",
    value: "₹1,00,000",
    iconColor: "#FFB74D", 
    iconBg: "#FFF3E0",
  },
  {
    id: 3,
    title: "Total Invoice Generated",
    value: "250",
    iconColor: "#64B5F6", // Blue
    iconBg: "#E3F2FD",
  },
  {
    id: 4,
    title: "Number Of Mandate Created",
    value: "250",
    iconColor: "#BA68C8", // Purple
    iconBg: "#F3E5F5",
  },
];

export default function SelectActionCard() {
  return (
    <Box
      sx={{
        display: "flex",
        gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
        gap: 1,
        width: '100%',
        height:'90',    
        mt: 1,
      }}
    >
      {cards.map((card) => (
        <Card
          key={card.id}
          sx={{
            borderRadius: 2,
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
            width: "25%"
          }}
        >
          <CardContent
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 1,
            }}
          >
            <Box
              sx={{
                backgroundColor: card.iconBg,
                borderRadius: 1,
                p: 1.5,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <DescriptionIcon
                sx={{
                  fontSize: 40,
                  color: card.iconColor,
                }}
              />
            </Box>

            <Box sx={{ display: "flex", flexDirection: "column" }}>
              <Typography
                variant="subtitle2"
                sx={{ color: "text.secondary", fontWeight: 100, fontSize: 10 }}
              >
                {card.title}
              </Typography>
              <Typography
                variant="h5"
                sx={{ fontWeight: "bold", mt: 1, color: "black", fontSize: "20px"}}
              >
                {card.value}
              </Typography>
            </Box>
          </CardContent>
        </Card>
      ))}
    </Box>
  );
}
