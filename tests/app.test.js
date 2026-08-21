const request = require("supertest");
const { app, sumar, restar } = require("../src/app");

describe("Aplicación web CI/CD", () => {
  test("GET / debe responder correctamente", async () => {
    const response = await request(app).get("/");

    expect(response.statusCode).toBe(200);
    expect(response.body.mensaje).toBe(
      "Aplicación CI/CD funcionando correctamente"
    );
  });

  test("GET /saludo/:nombre debe devolver un saludo", async () => {
    const response = await request(app).get("/saludo/Estiff");

    expect(response.statusCode).toBe(200);
    expect(response.body.mensaje).toBe("Hola, Estiff");
  });

  test("La función sumar debe sumar dos números", () => {
    expect(sumar(5, 3)).toBe(8);
  });

  test("La función restar debe restar dos números", () => {
    expect(restar(10, 4)).toBe(6);
  });

  test("GET /sumar/:a/:b debe retornar la suma", async () => {
    const response = await request(app).get("/sumar/7/5");

    expect(response.statusCode).toBe(200);
    expect(response.body.resultado).toBe(12);
  });
});
