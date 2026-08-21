const express = require("express");

const app = express();

app.use(express.json());

function sumar(a, b) {
  return a + b;
}

function restar(a, b) {
  return a - b;
}

app.get("/", (req, res) => {
  res.status(200).json({
    mensaje: "Aplicación CI/CD funcionando correctamente",
  });
});

app.get("/saludo/:nombre", (req, res) => {
  const { nombre } = req.params;

  res.status(200).json({
    mensaje: `Hola, ${nombre}`,
  });
});

app.get("/sumar/:a/:b", (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return res.status(400).json({
      error: "Los valores deben ser números",
    });
  }

  return res.status(200).json({
    resultado: sumar(a, b),
  });
});

app.get("/restar/:a/:b", (req, res) => {
  const a = Number(req.params.a);
  const b = Number(req.params.b);

  if (Number.isNaN(a) || Number.isNaN(b)) {
    return res.status(400).json({
      error: "Los valores deben ser números",
    });
  }

  return res.status(200).json({
    resultado: restar(a, b),
  });
});

if (require.main === module) {
  const PORT = process.env.PORT || 3000;

  app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en http://localhost:${PORT}`);
  });
}

module.exports = {
  app,
  sumar,
  restar,
};