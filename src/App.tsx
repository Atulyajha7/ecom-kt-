import { useState, useEffect } from "react";
import { AppBar, Toolbar, Typography, TextField, Box, Button } from "@mui/material";


interface SearchBarProps {
  searchTerm: string;
  setSearchTerm: React.Dispatch<React.SetStateAction<string>>;
}

function SearchBar({ searchTerm, setSearchTerm }: SearchBarProps) {
  return (
    <TextField
      size="small"
      placeholder="Search products"
      variant="outlined"
      sx={{ backgroundColor: "white", borderRadius: 1, width: 300 }}
      value={searchTerm}
      onChange={(e) => setSearchTerm(e.target.value)}
    />
  );
}

export default function App() {
  const products: string[] = [
    "iPhone 15",
    "Wooden Table",
    "Cricket Bat",
    "Harry Potter Book",
    "Laptop",
    "Sofa Set",
    "Football",
    "Bluetooth Speaker",
  ];

  const [searchTerm, setSearchTerm] = useState<string>("");
  const [filteredResults, setFilteredResults] = useState<string[]>([]);

  useEffect(() => {
    if (searchTerm.trim() === "") {
      setFilteredResults([]);
      return;
    }

    const filtered = products.filter((item) =>
      item.toLowerCase().includes(searchTerm.toLowerCase())
    );

    setFilteredResults(filtered);
    console.log("Filtered Results:", filtered);
  }, [searchTerm]);

  return (
    <Box>
      <AppBar position="fixed" sx={{ width: "100%", top: 0, left: 0 }}>
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 3 }}>
            <Typography variant="h6">E-KART</Typography>
            <Button color="inherit">Books</Button>
            <Button color="inherit">Furniture</Button>
            <Button color="inherit">Electronics</Button>
            <Button color="inherit">Sports</Button>
            <Button color="inherit">Gift Cards</Button>
            <Button color="inherit">Home & Kitchen</Button>
            <Button color="inherit">Cart</Button>
          </Box>
          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />
        </Toolbar>
      </AppBar>
    </Box>
  );
}
