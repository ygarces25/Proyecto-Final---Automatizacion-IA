# Casos de Prueba — HU-REGISTRO-01: Crear cuenta
## Derivados de la especificación funcional (REQ-R01 a REQ-R07)

### CP-01 · Registro exitoso con datos válidos completos ******
- **REQ que valida:** REQ-R01, REQ-R06
- **Precondición:** El usuario se encuentra en la página de registro `/registro` sin sesión activa. El email `ana.garcia@ejemplo.com` no existe en la base de datos.
- **Pasos:**
  1. Ingresar "Ana García" en el campo Nombre completo.
  2. Ingresar "ana.garcia@ejemplo.com" en el campo Email.
  3. Ingresar "Segura2026!" en el campo Contraseña.
  4. Ingresar "30" en el campo Edad.
  5. Hacer clic en el botón de registro.
- **Resultado esperado (según la spec):** El sistema crea la cuenta en base de datos, muestra confirmación visual de registro exitoso *(POR CONFIRMAR: texto o formato exacto)* y limpia completamente todos los campos del formulario (`value=""`).
- **Resultado obtenido:** *[Pendiente de ejecución]*
- **Estado:** Pendiente (PASA | FALLA → posible bug)
- **Tipo:** Feliz

### CP-02 · Intento de registro con email ya existente en el sistema ******
- **REQ que valida:** REQ-R07
- **Precondición:** Existe previamente un usuario registrado con el email `ana.garcia@ejemplo.com`.
- **Pasos:**
  1. Ingresar "Carlos Pérez" en Nombre completo.
  2. Ingresar "ana.garcia@ejemplo.com" en Email.
  3. Ingresar "ClaveValida123!" en Contraseña.
  4. Ingresar "28" en Edad.
  5. Hacer clic en el botón de registro.
- **Resultado esperado (según la spec):** El sistema rechaza el registro, no crea una cuenta duplicada en base de datos y muestra mensaje de error indicando que el email ya está en uso *(POR CONFIRMAR: texto exacto)*.
- **Resultado obtenido:** *[Pendiente de ejecución]*
- **Estado:** Pendiente (PASA | FALLA → posible bug)
- **Tipo:** Negativo

### CP-03 · Rechazo de registro con email sin símbolo @ ******
- **REQ que valida:** REQ-R03
- **Precondición:** El usuario se encuentra en `/registro`.
- **Pasos:**
  1. Ingresar "Pedro Gómez" en Nombre completo.
  2. Ingresar "pedrogomez.com" en Email.
  3. Completar Contraseña y Edad con valores válidos.
  4. Hacer clic en el botón de registro.
- **Resultado esperado (según la spec):** El sistema rechaza el envío indicando formato inválido de correo (debe contener `@`). No se crea la cuenta.
- **Resultado obtenido:** *[Pendiente de ejecución]*
- **Estado:** Pendiente (PASA | FALLA → posible bug)
- **Tipo:** Negativo

### CP-04 · Límite inferior de longitud de nombre (1 caracter - inválido)******
- **REQ que valida:** REQ-R02
- **Precondición:** El usuario se encuentra en `/registro`.
- **Pasos:**
  1. Ingresar "A" (1 caracter) en Nombre completo.
  2. Completar Email único, Contraseña y Edad con datos válidos.
  3. Hacer clic en el botón de registro.
- **Resultado esperado (según la spec):** El sistema rechaza el registro con mensaje de error de longitud mínima (mínimo 2 caracteres). No se crea la cuenta.
- **Resultado obtenido:** *[Pendiente de ejecución]*
- **Estado:** Pendiente (PASA | FALLA → posible bug)
- **Tipo:** Límite

### CP-05 · Límite inferior de longitud de contraseña (7 caracteres - inválida)******
- **REQ que valida:** REQ-R04
- **Precondición:** El usuario se encuentra en `/registro`.
- **Pasos:**
  1. Completar Nombre, Email único y Edad válidos.
  2. Ingresar "Pass12!" (7 caracteres) en Contraseña.
  3. Hacer clic en el botón de registro.
- **Resultado esperado (según la spec):** El sistema rechaza obligatoriamente la contraseña con mensaje de validación de longitud mínima (mínimo 8 caracteres). No se crea la cuenta.
- **Resultado obtenido:** *[Pendiente de ejecución]*
- **Estado:** Pendiente (PASA | FALLA → posible bug)
- **Tipo:** Límite

### CP-06 · Límite superior de edad (100 años - inválida)******
- **REQ que valida:** REQ-R05
- **Precondición:** El usuario se encuentra en la página de registro.
- **Pasos:**
  1. Completar Nombre, Email y Contraseña válidos.
  2. Ingresar "100" en el campo Edad.
  3. Hacer clic en el botón de registro.
- **Resultado esperado (según la spec):** El sistema rechaza el registro indicando que supera la edad máxima permitida (máximo 99).
- **Resultado obtenido:** *[Pendiente de ejecución]*
- **Estado:** Pendiente (PASA | FALLA → posible bug)
- **Tipo:** Límite