import * as React from "react";
import {
  Box,
  Button,
  Paper,
  TextField,
  Typography,
  Alert,
} from "@mui/material";

type LocalProduct = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

export default function NuevoProductoPage() {
  const [name, setName] = React.useState("");
  const [price, setPrice] = React.useState("");
  const [stock, setStock] = React.useState("");

  const [error, setError] = React.useState<string | null>(null);
  const [ok, setOk] = React.useState<string | null>(null);

  const save = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setOk(null);

    const n = name.trim();
    const p = Number(price);
    const s = Number(stock);

    if (!n) return setError("Ingresa un nombre.");
    if (!Number.isFinite(p) || p < 0) return setError("Precio inválido.");
    if (!Number.isFinite(s) || s < 0) return setError("Stock inválido.");

    const key = "local_products";
    const current: LocalProduct[] = (() => {
      try {
        const raw = localStorage.getItem(key);
        return raw ? (JSON.parse(raw) as LocalProduct[]) : [];
      } catch {
        return [];
      }
    })();

    const newItem: LocalProduct = {
      id: Date.now(),
      name: n,
      price: p,
      stock: s,
    };

    localStorage.setItem(key, JSON.stringify([newItem, ...current]));

    setName("");
    setPrice("");
    setStock("");
    setOk("Producto guardado.");
  };

  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight={900} gutterBottom>
        Registrar Nuevo Producto (local)
      </Typography>

      <Box component="form" onSubmit={save} sx={{ maxWidth: 980 }}>
        <TextField
          label="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          fullWidth
          size="small"
          sx={{ mb: 2 }}
        />

        <TextField
          label="Precio"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          fullWidth
          size="small"
          sx={{ mb: 2 }}
          inputProps={{ inputMode: "decimal" }}
        />

        <TextField
          label="Stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          fullWidth
          size="small"
          sx={{ mb: 2 }}
          inputProps={{ inputMode: "numeric" }}
        />

        <Button
          type="submit"
          variant="contained"
          sx={{
            backgroundColor: "#1f9d3a",
            "&:hover": { backgroundColor: "#17812f" },
            textTransform: "none",
            fontWeight: 700,
            borderRadius: 1,
          }}
        >
          Guardar Producto
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mt: 2, maxWidth: 980 }}>
          {error}
        </Alert>
      )}

      {ok && (
        <Alert severity="success" sx={{ mt: 2, maxWidth: 980 }}>
          {ok}
        </Alert>
      )}
    </Paper>
  );
}
