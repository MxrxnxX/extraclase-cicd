# Extraclase CI/CD con GitHub Actions

Proyecto desarrollado para el curso de Programación IV.

## Tecnologías

- Node.js
- Express
- Jest
- Supertest
- ESLint
- GitHub Actions

## Funcionalidades

La aplicación contiene una API web sencilla con endpoints de prueba para demostrar un proceso de Integración Continua y Despliegue Continuo.

## Pipeline CI

El workflow de Integración Continua ejecuta automáticamente:

1. Instalación de dependencias.
2. Análisis de código con ESLint.
3. Pruebas automatizadas con Jest.
4. Generación de cobertura de código.
5. Publicación del reporte de cobertura como artifact.

El pipeline se ejecuta con:

- Push a `main`.
- Push a `develop`.
- Pull Request hacia `main`.

## Ejecución local

```bash
npm install
npm start