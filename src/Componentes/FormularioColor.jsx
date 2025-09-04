import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import Form from "react-bootstrap/Form";

const FormularioColor = () => {
  return (
    <>
      <h3 className="text-center mt-5 fs-4">Administrar colores</h3>
      <div className="d-flex justify-content-center mt-4 px-3">
        <Card className="w-100 w-md-50">
          <Card.Body>
            <div className="d-flex flex-column flex-md-row align-items-center gap-3 gap-md-5">
              {/* Cuadro de color */}
              <div className="d-flex align-items-center justify-content-center">
                <div
                  className="bg-primary rounded"
                  style={{ width: "100px", height: "100px" }}
                ></div>
              </div>

              {/* Formulario */}
              <Form className="flex-grow-1 w-100">
                <Form.Group className="mb-3" controlId="formBasicColor">
                  <Form.Control
                    type="text"
                    placeholder="Ingrese un color. Ej: Azul"
                  />
                </Form.Group>
                <div className="d-flex justify-content-center">
                  <Button
                    className="w-100 w-md-auto"
                    style={{ maxWidth: "200px" }}
                    variant="primary"
                    type="submit"
                  >
                    Guardar
                  </Button>
                </div>
              </Form>
            </div>
          </Card.Body>
        </Card>
      </div>
    </>
  );
};

export default FormularioColor;
