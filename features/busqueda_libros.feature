# language: es
@busqueda
Característica: Búsqueda de libros en la Book Store
  Como visitante de la Book Store
  Quiero buscar libros por palabra clave
  Para encontrar rápidamente los que me interesan

  Antecedentes:
    Dado que estoy en el catálogo de libros

  @smoke @positivo
  Esquema del escenario: Búsqueda por <criterio> con la palabra clave existente "<palabra>"
    Dado que el catálogo contiene libros relacionados con "<palabra>"
    Cuando busco "<palabra>"
    Entonces veo solo los libros del catálogo relacionados con "<palabra>"

    Ejemplos:
      | criterio                 | palabra          |
      | título completo          | Git Pocket Guide |
      | parte del título         | JavaScript       |
      | autor                    | Kyle Simpson     |
      | editorial                | No Starch Press  |
      | título sin mayúsculas    | git pocket guide |

  # ISTQB Fundamentals no está en el catálogo, ver Hallazgos en el README
  @smoke @negativo
  Esquema del escenario: Búsqueda con la palabra clave inexistente "<palabra>"
    Dado que el catálogo no contiene libros relacionados con "<palabra>"
    Cuando busco "<palabra>"
    Entonces la lista de libros queda vacía
    Y no puedo avanzar ni retroceder de página

    Ejemplos:
      | palabra              |
      | ISTQB Fundamentals   |
      | libro-inexistente-qa |

  @positivo
  Escenario: Al limpiar la búsqueda se recupera el catálogo completo
    Cuando busco "libro-inexistente-qa"
    Y limpio la búsqueda
    Entonces veo todos los libros del catálogo
