import { useState } from "react";
import { useForm } from "react-hook-form";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";
import CardsColor from "./CardsColor";

const coloresEspanol = {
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

const FormularioColor = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [colores, setColores] = useState([]);
  const [colorActual, setColorActual] = useState("#FFFFFF");
  const [errorColor, setErrorColor] = useState("");

  const validacion = (datos) => {
    const nuevoColor = datos.color.trim().toLowerCase();
    if (!nuevoColor) return;

    // Si el color ya existe, mostramos un error visual
    if (colores.includes(nuevoColor)) {
      setErrorColor("Ese color ya está en la lista 🚫");
      setTimeout(() => setErrorColor(""), 2000);
      return;
    }

    // Si es un color conocido, usamos el hex, si no, usamos el texto directo
    const colorHex = coloresEspanol[nuevoColor] || nuevoColor;

    setColores([...colores, nuevoColor]);
    setColorActual(colorHex);
    reset();
  };

  const borrarColor = (nombreColor) => {
    const coloresFiltrados = colores.filter(
      (eliminarColor) => eliminarColor !== nombreColor
    );
    setColores(coloresFiltrados);

    // Si borro el color actual, pongo blanco
    if (colorActual === nombreColor || colorActual === coloresEspanol[nombreColor]) {
      setColorActual("#FFFFFF");
    }
  };

  return (
    <>
      <h3 className="text-center mt-5 fs-3 fw-bold text-primary">
        🎨 Administrar Colores
      </h3>

      <div className="d-flex justify-content-center mt-4 px-3">
        <Card className="shadow-lg border-0 rounded-4 w-100 w-md-50">
          <Card.Body>
            <div className="d-flex flex-column flex-md-row align-items-center gap-4 gap-md-5">
              
              {/* Cuadro de color actual */}
              <div className="text-center">
                <div
                  className="rounded-circle shadow-sm border"
                  style={{
                    width: "110px",
                    height: "110px",
                    backgroundColor: colorActual,
                    border: "2px solid #ddd",
                    transition: "background-color 0.3s ease",
                  }}
                ></div>
                <p className="mt-2 text-secondary fw-bold">
                  {colorActual.toUpperCase()}
                </p>
              </div>

              {/* Formulario */}
              <Form
                className="flex-grow-1 w-100"
                onSubmit={handleSubmit(validacion)}
              >
                <Form.Group className="mb-3" controlId="formBasicColor">
                  <Form.Control
                    type="text"
                    placeholder="Ingrese un color. Ej: Azul, Rojo, Celeste"
                    {...register("color", {
                      required: "Debe ingresar un color",
                    })}
                    isInvalid={!!errors.color}
                    className="rounded-3 shadow-sm"
                  />
                  <Form.Control.Feedback type="invalid">
                    {errors.color?.message}
                  </Form.Control.Feedback>
                  {errorColor && (
                    <Form.Text className="text-danger">{errorColor}</Form.Text>
                  )}
                </Form.Group>

                <div className="d-flex justify-content-center">
                  <Button
                    className="w-100 w-md-auto rounded-3 shadow-sm fw-bold"
                    style={{ maxWidth: "200px" }}
                    variant="success"
                    type="submit"
                  >
                    ✅ Guardar Color
                  </Button>
                </div>
              </Form>
            </div>
          </Card.Body>
        </Card>
      </div>

      {/* Lista de colores */}
      <div className="d-flex justify-content-center mt-4">
        <CardsColor colores={colores} borrarColor={borrarColor} />
      </div>
    </>
  );
};

export default FormularioColor;
