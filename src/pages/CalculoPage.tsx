calculoPage.tsx
import * as React from "react";
import { Box, Button, Paper, TextField, Typography, Alert } from "@mui/material";

function money(n: number) {
  if (!Number.isFinite(n)) return "-";
  return `$${n.toFixed(2)}`;
}

export default function calculoPage() {
  const [unitPrice, setUnitPrice] = React.useState("");
  const [qty, setQty] = React.useState("");
  const [totalValue, setTotalValue] = React.useState<number | null>(null);

  const [priceIva, setPriceIva] = React.useState("");
  const [ivaValue, setIvaValue] = React.useState<number | null>(null);

  const [origPrice, setOrigPrice] = React.useState("");
  const [discountPct, setDiscountPct] = React.useState("");
  const [finalPrice, setFinalPrice] = React.useState<number | null>(null);

  const [error, setError] = React.useState<string | null>(null);

  const calcTotal = () => {
    setError(null);
    const p = Number(unitPrice);
    const q = Number(qty);
    if (!Number.isFinite(p) || p < 0) return setError("Precio unitario invalido.");
    if (!Number.isFinite(q) || q < 0) return setError("Cantidad invalida.");
    setTotalValue(p * q);
  };

  const calcIVA = () => {
    setError(null);
    const p = Number(priceIva);
    if (!Number.isFinite(p) || p < 0) return setError("Precio invalido.");
    setIvaValue(p * 0.12);
  };

  const calcDiscount = () => {
    setError(null);
    const p = Number(origPrice);
    const d = Number(discountPct);
    if (!Number.isFinite(p) || p < 0) return setError("Precio original invalido.");
    if (!Number.isFinite(d) || d < 0 || d > 100) return setError("Descuento invalido (0 a 100).");
    setFinalPrice(p - p * (d / 100));
  };

  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight={900} gutterBottom>
        Cálculos de Inventario
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ maxWidth: 980 }}>
        <Typography variant="h6" fontWeight={800} sx={{ mt: 1 }}>
          1. Valor Total de un Producto
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          Precio Unitario:
        </Typography>
        <TextField
          value={unitPrice}
          onChange={(e) => setUnitPrice(e.target.value)}
          fullWidth
          size="small"
          sx={{ mb: 2 }}
          inputProps={{ inputMode: "decimal" }}
        />

        <Typography variant="body2">Cantidad en Stock:</Typography>
        <TextField
          value={qty}
          onChange={(e) => setQty(e.target.value)}
          fullWidth
          size="small"
          sx={{ mb: 2 }}
          inputProps={{ inputMode: "numeric" }}
        />

        <Button
          variant="contained"
          onClick={calcTotal}
          sx={{
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 1,
            mb: 2,
          }}
        >
          Calcular Valor Total
        </Button>

        {totalValue !== null && (
          <Alert severity="info" sx={{ mb: 3 }}>
            Total: {money(totalValue)}
          </Alert>
        )}

        <Typography variant="h6" fontWeight={800} sx={{ mt: 1 }}>
          2. Calcular IVA (12%)
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          Precio del Producto:
        </Typography>
        <TextField
          value={priceIva}
          onChange={(e) => setPriceIva(e.target.value)}
          fullWidth
          size="small"
          sx={{ mb: 2 }}
          inputProps={{ inputMode: "decimal" }}
        />

        <Button
          variant="contained"
          onClick={calcIVA}
          sx={{
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 1,
            mb: 2,
            backgroundColor: "#0ea5b7",
            "&:hover": { backgroundColor: "#0b8c9b" },
          }}
        >
          Calcular IVA
        </Button>

        {ivaValue !== null && (
          <Alert severity="info" sx={{ mb: 3 }}>
            IVA: {money(ivaValue)}
          </Alert>
        )}

        <Typography variant="h6" fontWeight={800} sx={{ mt: 1 }}>
          3. Calcular Precio con Descuento
        </Typography>

        <Typography variant="body2" sx={{ mt: 1 }}>
          Precio Original:
        </Typography>
        <TextField
          value={origPrice}
          onChange={(e) => setOrigPrice(e.target.value)}
          fullWidth
          size="small"
          sx={{ mb: 2 }}
          inputProps={{ inputMode: "decimal" }}
        />

        <Typography variant="body2">Porcentaje de Descuento:</Typography>
        <TextField
          value={discountPct}
          onChange={(e) => setDiscountPct(e.target.value)}
          fullWidth
          size="small"
          sx={{ mb: 2 }}
          inputProps={{ inputMode: "decimal" }}
        />

        <Button
          variant="contained"
          onClick={calcDiscount}
          sx={{
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 1,
            mb: 2,
            backgroundColor: "#16a34a",
            "&:hover": { backgroundColor: "#12813b" },
          }}
        >
          Calcular Precio Final
        </Button>

        {finalPrice !== null && (
          <Alert severity="info">
            Precio final: {money(finalPrice)}
          </Alert>
        )}
      </Box>
    </Paper>
  );
}