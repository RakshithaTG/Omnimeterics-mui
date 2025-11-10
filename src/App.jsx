import { useState } from 'react'
import './App.css'
import PrimarySearchAppBar from './components/NavComp'
import SelectActionCard from './components/Card'
import ChartSwitcher from './components/ChartSwitch'
import AmountTable from './components/Table'
import { Box } from '@mui/material'
import InvoiceChart from './components/Donut'
import MandateTable from './components/Mandate'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <PrimarySearchAppBar/>
  < SelectActionCard />
        <Box
      sx={{
        display: "flex",
        gap: 2,
        p: 2,
      }}
    >
      <Box sx={{ flex: 1 }}>
        <ChartSwitcher />
      </Box>

      <Box sx={{ flex: 1 }}>
        <AmountTable />
      </Box>
    </Box>
     <Box
      sx={{
        width: "95%",
        margin: "auto",
        display: "flex",
        flexDirection: "row", 
        justifyContent: "space-between", 
        alignItems: "flex-start",
        gap: 3,
        mt: 3,
        flexWrap: "nowrap", 
      }}
    >
      {/* Left - Mandate Table */}
      <Box sx={{ flex: 1.2 }}>
        <MandateTable />
      </Box>

      {/* Right - Invoice Chart */}
      <Box sx={{ flex: 0.8 }}>
        <InvoiceChart />
      </Box>
    </Box>
        
    </>
  )
}

export default App
