import { Paper, Typography } from "@mui/material";

export default function HomePage() {
  return (
    <Paper sx={{ p: 3, borderRadius: 3 }}>
      <Typography variant="h4" fontWeight={900} gutterBottom>
        Bienvenido a la Gestion de Inventario
      </Typography>

      <Typography color="text.secondary">
        Consulta, registra y realiza cálculos sobre los productos del inventario.
      </Typography>

      <img src="https://picsum.photos/id/1080/800/300"/>

      <div className="card-deck mt-4">
        <div className="card">
            <div className="card-body"> 
                <h5 className="card-title">Listado De Productos</h5>
                <p className="card-text">Ahora se llena dinamicamente con personajes de dragon ball (con fotos)</p>
                </div>
            </div>
        </div>

      <Typography sx={{ mt: 2 }}>
        Usa el menú superior (oscuro) para navegar entre páginas.
      </Typography>
    </Paper>
  );
}