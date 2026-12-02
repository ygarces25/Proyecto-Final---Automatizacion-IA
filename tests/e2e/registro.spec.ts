import { test, expect } from '@playwright/test';
import { RegistroPage } from '../../pages/registro-page';

test.describe('Registro', () => {
  let registroPage: RegistroPage;

  test.beforeEach(async ({ page }) => {
    // Navegar directamente a la página de registro antes de cada caso de prueba
    registroPage = new RegistroPage(page);
    await registroPage.goto();
  });

  test('CP01 Registro exitoso con datos válidos completos', async ({ page }) => {
    // Generar correo dinámico único para garantizar idempotencia en cada ejecución
    //const correoUnico = `usuario_valido_${Date.now()}@ejemplo.com`;

    // Diligenciar formulario con datos válidos

    await registroPage.registro('Laura Díaz', 'lauradiaz@gmail.com', 'PasswordSeguro123', '25');

    // Enviar formulario
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    // Verificación de mensaje de éxito en pantalla
    await expect(page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible();
    //await expect(registroPage.mensajeExito).toBeVisible();
  });

  test('CP02 Intento de registro con email ya existente en el sistema', async ({ page }) => {
    //const correoDuplicado = `usuario_existente_${Date.now()}@ejemplo.com`;

    // 1. Registro inicial exitoso para dar de alta el correo en el sistema

    await registroPage.registro('Karla Peña', 'karlapeña@gmail.com', 'PasswordSeguro345', '35');
    await page.getByRole('button', { name: 'Crear cuenta' }).click();
    await expect(page.getByText('¡Registro exitoso! Tu cuenta ha sido creada.')).toBeVisible();

    // 2. Segundo intento de registro utilizando el mismo correo
    // await page.goto('https://playground.calidadsinhumo.com/registro');

    await registroPage.registro('Karol Marquez', 'karlapeña@gmail.com', 'PasswordSeguro678', '40');
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    // Verificación de mensaje de error por duplicidad
    await expect(page.getByText('Este email ya está registrado')).toBeVisible();
  });

  test('CP03 Rechazo de registro con email sin símbolo @', async ({ page }) => {

    await registroPage.registro('Karol Marquez', 'karolmarquezgmail.com', 'PasswordSeguro890', '41');
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    // Verificación de mensaje de error por formato de email
    await expect(page.getByText('El email no tiene un formato válido')).toBeVisible();
  });

  test('CP04 Límite inferior de longitud de nombre (1 caracter - inválido)', async ({ page }) => {
    // Nombre de solo 1 caracter (el mínimo permitido según especificación es 2)	

    await registroPage.registro('A', 'analoreal@gmail.com', 'PasswordSeguro888', '45');
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    // Verificación de mensaje de error de longitud de nombre
    await expect(page.getByText('El nombre debe tener entre 2 y 50 caracteres')).toBeVisible();
  });

  test('CP05 Límite inferior de longitud de contraseña (7 caracteres - inválida)', async ({ page }) => {
    // Contraseña de 7 caracteres (el mínimo permitido es 8)

    await registroPage.registro('Ana Loreal', 'analoreal@gmail.com', 'Pass123', '45');
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    // Verificación de mensaje de error de longitud mínima de contraseña
    await expect(page.getByText('La contraseña debe tener al menos 8 caracteres')).toBeVisible();
  });

  test('CP06 Límite superior de edad (100 años - inválida)', async ({ page }) => {
    // Edad de 100 años (el valor máximo permitido es 99)

    await registroPage.registro('Ana Loreal', 'analoreal@gmail.com', 'PasswordSeguro888', '100');
    await page.getByRole('button', { name: 'Crear cuenta' }).click();

    // Verificación de mensaje de error por edad máxima superada
    await expect(page.getByText('La edad máxima es 99')).toBeVisible();

  });

});

