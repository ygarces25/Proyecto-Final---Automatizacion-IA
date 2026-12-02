import { defineConfig, devices } from '@playwright/test';

/**
 * URLs base parametrizadas mediante variables de entorno.
 * Si no están definidas, se asigna el valor provisional 'POR CONFIRMAR'.
 */
const urlBaseUi = process.env.BASE_URL_UI || 'https://playground.calidadsinhumo.com';
const urlBaseApi = process.env.BASE_URL_API || 'POR CONFIRMAR';

export default defineConfig({
  // Directorio raíz donde Playwright buscará las pruebas
  testDir: './tests',

  // Tiempo máximo de ejecución por test individual (30 segundos)
  timeout: 30 * 1000,

  // Tiempo máximo de espera para aserciones expect() (5 segundos)
  expect: {
    timeout: 5 * 1000,
  },

  // Ejecución en paralelo por defecto
  fullyParallel: true,

  // Prohibir test.only en entornos de integración continua (CI)
  forbidOnly: !!process.env.CI,

  // Reintentos automáticos: 2 en CI, 0 en local
  retries: process.env.CI ? 2 : 0,

  // Workers en paralelo
  workers: process.env.CI ? 1 : undefined,

  // Reporte visual HTML sin abrir automáticamente en consola
  reporter: [['html', { open: 'never' }]],

  // Opciones globales compartidas
  use: {
    // Captura trazas detalladas solo en el primer reintento tras un fallo
    trace: 'on-first-retry',
  },

  // Configuración de proyectos segregados por capa
  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: urlBaseUi,
        headless: true,
      },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: urlBaseApi,
      },
    },
    {
      name: 'integrado',
      testDir: './tests/integrado',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: urlBaseUi,
        headless: true,
      },
    },
  ],
});

