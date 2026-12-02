# Reporte del Agente POM

## Resultado de la verificación

> VERIFICACIÓN SUPERADA — Rúbrica estática 12/12 y exit code 0.

## Tabla resumen

| Intento | POM | Test | Evidencia HTML | URL |
| :--- | :--- | :--- | :--- | :--- |
| 1 | `tests/pages/registro-page.ts` | `tests/ui/registro.spec.ts` | `evidence/registro-form.html` | https://playground.calidadsinhumo.com/registro |
| 2 | `tests/pages/registro-page.ts` | ídem | ídem | ídem |
| 3 | `tests/pages/registro-page.ts` | ídem | ídem | ídem |

---

## Evidencia estática — Rúbrica POM

### 1. Locators semánticos (3/3)
- `getByLabel('Nombre completo')` — respaldado por `<label for="name">` en evidencia HTML.
- `getByLabel('Email')` — respaldado por `<label for="email">`.
- `getByLabel('Contraseña')` — respaldado por `<label for="password">`.
- `getByLabel('Edad')` — respaldado por `<label for="age">`.
- `getByRole('button', { name: 'Crear cuenta' })` — respaldado por `<button>Crear cuenta</button>`.

### 2. Aserciones fuera del POM (3/3)
- El POM no contiene ningún `expect`. Todas las aserciones están en el test.

### 3. Estructura POM (3/3)
- `readonly page: Page` declarado.
- Locators como propiedades `readonly`.
- `goto()` separado de las acciones.
- `registro()` recibe parámetros claros y solo rellena campos.

### 4. Acciones limpias (3/3)
- `goto()` hace únicamente la navegación.
- `registro()` hace únicamente los cuatro `fill()`. El `click()` del botón queda en cada test.
- Sin mezcla de responsabilidades ni lógica de verificación.

**Total rúbrica estática: 12/12 — CALIDAD COMPLETA**

---

## Evidencia ejecutable

```
Comando:   npx playwright test tests/ui/registro.spec.ts --project=ui
Exit code: 0
Tests pasados:  6 de 6
Tests fallidos: 0
Duración:  4.9s
```

---

## Cambios realizados

- **Intento 1:** Creado POM en `pages/registro-page.ts` (ruta incorrecta — el import apuntaba a `tests/pages/`).
- **Intento 2:** Creado POM en `tests/pages/registro-page.ts` (ruta correcta). Corregidos por el QA humano los defectos del test: comillas en `test.describe` y encoding UTF-8.
- **Intento 3:** POM sin cambios. Fallo de CP01 identificado como click comentado en el test (línea 22). QA humano descomentó la línea.
- **Verificación final:** 6/6 pasados, exit code 0.

---

## Alcance de esta verificación

El POM fue verificado contra la rúbrica de 12 criterios y ejecutado con el test objetivo. Los 6 casos de prueba (CP01–CP06) pasan correctamente. El POM no contiene aserciones ni lógica de negocio; solo encapsula navegación y llenado de campos.

---

## Estado del workflow

- **Estado automático: CANDIDATO**
- **Decisión humana: ACEPTADO** ✅ — confirmado por el QA humano el 29/11/2026
- Rúbrica: 12/12
- Exit code: 0
- Tests: 6/6 pasados
- POM: `tests/pages/registro-page.ts`
