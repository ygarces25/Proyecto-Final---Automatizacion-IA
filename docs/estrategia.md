# Estrategia de pruebas — Academia sin Humo

## Riesgo principal
- Riesgo: 
  Registro de emails duplicados por falta de restricción única en Backend/BD o condición de carrera
  
- A quién afecta y cómo: 
  Afecta al Negocio, bloqueando el acceso unívoco del usuario a la plataforma. 

| ID       | Descripción                                                                                                                  | Categoría             | Impacto                                                                                                                                       | Nivel     | Justificación / Observación                                                                                                                     |
| :---     | :---                                                                                                                         | :---                  | :---                                                                                                                                          | :---      | :---                                                                                                                                            |
| **R-01** | **Registro de emails duplicados por falta de restricción única en Backend/BD o condición de carrera**                        | Datos / Negocio       | Colisión de identidad, corrupción de base de datos e imposibilidad de determinar a qué estudiante pertenece la cuenta para login y cursos.    | **ALTO**  | *Justificación:* Viola la regla crítica de unicidad, corrompe la integridad referencial y bloquea el acceso unívoco del usuario a la plataforma.|

## Flujos evaluados
| Flujo              | Frecuencia | Valor/Riesgo                           | ¿Automatizo?            | Capa (UI/API/integrado) | Por qué                                                                                                                                                                                   |
|--------------------|------------|----------------------------------------|-------------------------|-------------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
|Registro            |Alta        |Alto                                    |        Sí               |            UI           |                                                                                                                                                                                           |
|||||||
|||||||
|||||||

## Alcance elegido  
- Lo que SÍ entra:
- Lo que NO entra, y por qué:
- Lo que NO voy a poder demostrar con estas pruebas: