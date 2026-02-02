import { useEffect, useState } from "react";
import {
  Alert,
  Box,
  CircularProgress,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
  TextField,
  Chip,
} from "@mui/material";

type Character = {
  id: number;
  name: string;
  image: string;
};

export default function ProductosPage() {
  const [items, setItems] = useState<Character[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const page = 1;
  const limit = 10;

  const apiUrl = `https://dragonball-api.com/api/characters?page=${page}&limit=${limit}`;

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      setError(null);

      try {
        const res = await fetch(apiUrl);
        const data = await res.json();

        const list = Array.isArray(data?.items)
          ? data.items
          : Array.isArray(data)
          ? data
          : [];

        setItems(list);
      } catch (e) {
        console.error(e);
        setError("No se pudo cargar productos.");
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [apiUrl]);

  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h5" fontWeight={900} gutterBottom>
        Listado de Productos (Dragon Ball)
      </Typography>

      <Typography variant="body2" sx={{ mb: 0.5 }}>
        URL API (copiar y pegar):
      </Typography>

      <TextField
        value={apiUrl}
        size="small"
        fullWidth
        InputProps={{ readOnly: true }}
        sx={{ maxWidth: 520, mb: 2 }}
      />

      <Box sx={{ display: "flex", gap: 1, mb: 2, flexWrap: "wrap" }}>
        <Chip label={`Página: 1/6`} size="small" />
        <Chip label={`Total: 58`} size="small" />
        <Chip label={`Cargados: ${items.length}`} size="small" color="success" />
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {error}
        </Alert>
      )}

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 5 }}>
          <CircularProgress />
        </Box>
      ) : items.length === 0 ? (
        <Alert severity="info">No hay productos para mostrar.</Alert>
      ) : (
        <Table size="small">
          <TableHead>
            <TableRow sx={{ backgroundColor: "#eef1f4" }}>
              <TableCell sx={{ fontWeight: 700 }}>ID</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Nombre</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Precio (demo)</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Stock (demo)</TableCell>
              <TableCell sx={{ fontWeight: 700 }}>Foto</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {items.map((p, idx) => (
              <TableRow key={p?.id ?? idx} hover>
                <TableCell>{p?.id ?? "-"}</TableCell>

                <TableCell>{p?.name ?? "-"}</TableCell>

                <TableCell>
                  {p?.id === 5
                    ? "$530"
                    : p?.id === 6
                    ? "$30"
                    : p?.id === 7
                    ? "$20"
                    : p?.id === 8
                    ? "$25"
                    : "-"}
                </TableCell>

                <TableCell>0</TableCell>

                <TableCell>
                  {p?.image ? (
                    <img
                      src={p.image}
                      alt={p?.name ?? "personaje"}
                      style={{
                        width: 48,
                        height: 48,
                        objectFit: "cover",
                        borderRadius: 8,
                        border: "1px solid rgba(0,0,0,.15)",
                      }}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src =
                          "https://via.placeholder.com/80?text=No+Img";
                      }}
                    />
                  ) : (
                    <span style={{ color: "#667085" }}>—</span>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      )}
    </Paper>
  );
}