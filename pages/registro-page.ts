import { Page, Locator } from '@playwright/test';

/**
 * Page Object del formulario de registro.
 * URL de referencia: https://playground.calidadsinhumo.com/registro
 * Evidencia HTML: evidence/registro-form.html
 */
export class RegistroPage {
  readonly page: Page;

  // Locators semánticos basados en labels del HTML real
  readonly campoNombre: Locator;
  readonly campoEmail: Locator;
  readonly campoContrasena: Locator;
  readonly campoEdad: Locator;
  readonly botonCrearCuenta: Locator;

  constructor(page: Page) {
    this.page = page;
    this.campoNombre     = page.getByLabel('Nombre completo');
    this.campoEmail      = page.getByLabel('Email');
    this.campoContrasena = page.getByLabel('Contraseña');
    this.campoEdad       = page.getByLabel('Edad');
    this.botonCrearCuenta = page.getByRole('button', { name: 'Crear cuenta' });
  }

  /** Navega a la página de registro. */
  async goto(): Promise<void> {
    await this.page.goto('https://playground.calidadsinhumo.com/registro');
  }

  /**
   * Rellena los cuatro campos del formulario de registro.
   * No envía el formulario; eso lo controla el test.
   */
  async registro(
    nombre: string,
    email: string,
    contrasena: string,
    edad: string,
  ): Promise<void> {
    await this.campoNombre.fill(nombre);
    await this.campoEmail.fill(email);
    await this.campoContrasena.fill(contrasena);
    await this.campoEdad.fill(edad);
  }
}
