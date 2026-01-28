import { test, expect } from "@playwright/test";
/*
test("Acceso a la lista de alumnos", async ({ page }) => {
  await page.goto("http://localhost:5173/Alumnos");
  await expect(page).toHaveURL("http://localhost:5173/Alumnos");
});

test("Creacion de alumnos", async ({ page }) => {
  await page.goto("http://localhost:5173/Alumnos");

  await page.getByRole("button", { name: "crear" }).click();
  await page.locator("#nombre").fill("Angelina");
  await page.getByLabel("apellidos").fill("Quiroz");
  await page.getByRole("button", { name: "Crear alumno" }).click();

  await expect(page).toHaveURL("http://localhost:5173/Alumnos");
});
test("Editar alumno", async ({ page }) => {
  await page.goto("http://localhost:5173/Alumnos");

  await page.getByRole("button", { name: "Editar" }).nth(1).click();
  await page.locator("#nombre").fill("Odi");
  await page.getByLabel("apellidos").fill("Quiroz");
  await page.getByRole("button", { name: "Guardar alumno" }).click();

  await expect(page).toHaveURL("http://localhost:5173/Alumnos");
});
 

test("Eliminar alumno", async ({ page }) => {
  await page.goto("http://localhost:5173/Alumnos");

  await page.getByRole("button", { name: "Eliminar" }).nth(1).click();
  await expect(page).toHaveURL("http://localhost:5173/Alumnos");
});

test("Iniciar sesión exitoso", async ({ page }) => {
  await page.goto("http://localhost:5173/Login");

  await page.getByLabel("correo").fill("ana@ana.com");
  await page.locator("#password").fill("12345");
  await page.getByRole("button", { name: "iniciar" }).click();

  await expect(page).toHaveURL("http://localhost:5173/inicio");
});

test("Datos incorrectos", async ({ page }) => {
  await page.goto("http://localhost:5173/Login");

  await page.getByLabel("correo").fill("luis@ana.com");
  await page.locator("#password").fill("12345123");
  await page.getByRole("button", { name: "iniciar" }).click();

  await expect(page.locator(".error")).toHaveText("No se pudo iniciar sesión");
});

test("Envio de correo", async ({ page }) => {
  await page.goto("http://localhost:5173/Recuperar");

  await page.getByLabel("correo").fill("ana@ana.com");
  await page.getByRole("button", { name: "Enviar enlace" }).click();

  await expect(page.locator(".mensaje")).toHaveText(
    "Sigue las instrucciones que se enviaron a tu correo"
  );
});

test("Envio de correo", async ({ page }) => {
  await page.goto(
    "http://localhost:5173/RecuperarContrase%C3%B1a?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MjUsImNvcnJlbyI6ImFuYUBhbmEuY29tIiwidGlwbyI6InJlY3VwZXJhY2nDs24iLCJpYXQiOjE3NjQwMTU1ODEsImV4cCI6MTc2NDAxNjQ4MX0.EPKyO3ay3aRuh4IoPFYNyCEc4I_-m3M6pQ-ARhHt7d8"
  );

  await page.locator("#password").fill("123456");
  await page.getByLabel("confirmar").fill("123456");
  await page.getByRole("button", { name: "Guardar nueva contraseña" }).click();
});

test("Acceso a la lista de grupos", async ({ page }) => {
  await page.goto("http://localhost:5173/Grupos");
  await expect(page).toHaveURL("http://localhost:5173/Grupos");
});

test("Creacion de grupo", async ({ page }) => {
  await page.goto("http://localhost:5173/Grupos");

  await page.getByRole("button", { name: "+ Crear nuevo grupo" }).click();
  await page.locator("#nombre").fill("3A");
  await page.selectOption("#turno", "Mixto");
  await page.getByRole("button", { name: "Crear grupo" }).click();

  await expect(page).toHaveURL("http://localhost:5173/Grupos");
});


test("Editar grupo", async ({ page }) => {
  await page.goto("http://localhost:5173/Grupos");

  await page.getByRole("button", { name: "Editar" }).nth(3).click();
  await page.locator("#nombre").fill("3C");
  await page.selectOption("#turno", { index: 2 });
  await page.getByRole("button", { name: "Guardar grupo" }).click();

  await expect(page).toHaveURL("http://localhost:5173/Grupos");
});
*/

test("Eliminar grupo", async ({ page }) => {
  await page.goto("http://localhost:5173/Grupos");

  await page.getByRole("button", { name: "Eliminar" }).nth(3).click();
  await expect(page).toHaveURL("http://localhost:5173/Grupos");
});
