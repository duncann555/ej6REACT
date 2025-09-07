import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";

// Mapa de colores en español
const coloresEspañol = {
  rojo: "#FF0000",
  azul: "#007BFF",
  verde: "#28A745",
  amarillo: "#FFD700",
  negro: "#000000",
  blanco: "#FFFFFF",
  gris: "#808080",
  rosa: "#FF69B4",
  violeta: "#8A2BE2",
  naranja: "#FF8C00",
  celeste: "#00CED1",
  marron: "#8B4513",
  dorado: "#FFD700",
  plateado: "#C0C0C0",
  turquesa: "#40E0D0",
};

const CardsColor = ({ colores, borrarColor }) => {
  return (
    <div className="d-flex flex-wrap justify-content-center gap-4">
      {colores.length === 0 ? (
        <p className="text-muted fs-5">No hay colores guardados aún 🎨</p>
      ) : (
        colores.map((color, index) => {
          // Si el color está en el mapa, usamos su hex
          const colorHex = coloresEspañol[color] || color;

          return (
            <Card
              key={index}
              className="shadow-lg border-0 rounded-4"
              style={{
                width: "160px",
                transition: "transform 0.2s ease, box-shadow 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.05)";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(0, 0, 0, 0.2)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 4px 8px rgba(0, 0, 0, 0.1)";
              }}
            >
              <Card.Body className="d-flex flex-column align-items-center gap-3">

                {/* Muestra el cuadrado del color */}
                <div
                  className="rounded-circle border shadow-sm"
                  style={{
                    width: "90px",
                    height: "90px",
                    backgroundColor: colorHex,
                    transition: "background-color 0.3s ease",
                  }}
                ></div>

                {/* Nombre del color con mayúscula inicial */}
                <Card.Text className="text-center fw-bold text-capitalize fs-6">
                  {color}
                </Card.Text>

                {/* Botón para borrar */}
                <Button
                  variant="outline-danger"
                  size="sm"
                  className="rounded-pill px-3 fw-bold shadow-sm"
                  onClick={() => borrarColor(color)}
                >
                  🗑 Borrar
                </Button>
              </Card.Body>
            </Card>
          );
        })
      )}
    </div>
  );
};

export default CardsColor;
